// aGoldenStorage's reader (native\agsread.exe, built by helper/build.js with the C# compiler that comes with Windows).
// It only READS: every folder and file under a folder, or on a whole NTFS drive, with the room each one really takes on
// the disk (compression, sparse files, tiny files kept inside NTFS's own file table). It writes nothing and runs nothing.
//   agsread.exe walk <folder> [name to skip right under it ...]   any user: asks Windows for each folder's list, with sizes
//   agsread.exe drives                                           any user: each drive's letter, label, size, free room, kind and file system
//   agsread.exe mft <drive or image> [name to skip ...]          administrator: reads the drive's file table directly
//                                                                (like Everything / WizTree: a whole drive in seconds)
// Output (UTF-8), one line each:  id \t parent \t flags \t size \t allocated \t modified(ms since 1970) \t name
//   flags: 1 folder · 2 compressed · 4 sparse · 8 kept inside the file table (takes no clusters) · 16 another name of a file already listed (hard link: no room of its own)
// First line "ok walk|mft <root>", then a "p <count>" line every 50,000 entries, last line "end <count>".
// A problem: "error <what>" and exit code 1 (the app then reads the drive its usual way).
using System;
using System.Collections.Generic;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using Microsoft.Win32.SafeHandles;

[assembly: System.Reflection.AssemblyTitle("aGoldenStorage reader")]
[assembly: System.Reflection.AssemblyProduct("aGoldenStorage")]
[assembly: System.Reflection.AssemblyCompany("SirGoldenTaco")]
[assembly: System.Reflection.AssemblyDescription("Reads folder and file names and sizes for aGoldenStorage")]
[assembly: System.Reflection.AssemblyVersion("1.0.0.0")]

static class AgsRead {
  static TextWriter o;
  static long count;
  static long clusterSize = 4096;
  static HashSet<string> skip = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

  static int Main(string[] a) {
    var w = new StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false), 1 << 20); w.NewLine = "\n"; o = w;
    try {
      if (a.Length >= 1 && a[0] == "drives") { Drives(); o.Flush(); return 0; }
      for (int i = 2; i < a.Length; i++) skip.Add(a[i]);
      if (a.Length >= 2 && a[0] == "walk") Walk(a[1]);
      else if (a.Length >= 2 && a[0] == "mft") Mft(a[1]);
      else { o.WriteLine("error usage: walk <folder> | mft <drive> | drives"); o.Flush(); return 2; }
      o.WriteLine("end " + count); o.Flush(); return 0;
    } catch (Exception e) {
      o.WriteLine("error " + e.Message.Replace("\r", " ").Replace("\n", " ")); o.Flush(); return 1;
    }
  }

  // ------------------------------------------------------------------ drives: any user; what Windows says about each drive
  // one line each:  d \t letter (C:\) \t label \t size \t free for this user \t kind (2 removable, 3 disk, 4 network, 5 CD) \t file system (NTFS, FAT32, exFAT ...)
  static void Drives() {
    o.WriteLine("ok drives");
    foreach (var d in DriveInfo.GetDrives()) {
      try {
        if (!d.IsReady || d.TotalSize <= 0) continue;
        string label = ""; try { label = d.VolumeLabel ?? ""; } catch { }
        string fmt = ""; try { fmt = d.DriveFormat ?? ""; } catch { }
        o.WriteLine("d\t" + d.Name + "\t" + label.Replace('\t', ' ').Replace('\n', ' ').Replace('\r', ' ') + "\t" + d.TotalSize + "\t" + d.AvailableFreeSpace + "\t" + (int)d.DriveType + "\t" + fmt);
      } catch { }
    }
    o.WriteLine("end 0");
  }

  static long Ms(long filetime) { return filetime <= 0 ? 0 : filetime / 10000 - 11644473600000L; }
  static void Line(long id, long parent, int flags, long size, long alloc, long ms, string name) {
    o.Write(id); o.Write('\t'); o.Write(parent); o.Write('\t'); o.Write(flags); o.Write('\t'); o.Write(size); o.Write('\t');
    o.Write(alloc); o.Write('\t'); o.Write(ms); o.Write('\t'); o.Write(name.Replace('\t', ' ').Replace('\n', ' ').Replace('\r', ' ')); o.Write('\n');
    if (++count % 50000 == 0) { o.WriteLine("p " + count); o.Flush(); }
  }

  // ------------------------------------------------------------------ walk: any user, any file system
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
  static extern SafeFileHandle CreateFileW(string name, uint access, uint share, IntPtr sec, uint disp, uint flags, IntPtr tmpl);
  [DllImport("kernel32.dll", SetLastError = true)]
  static extern bool GetFileInformationByHandleEx(SafeFileHandle h, int cls, IntPtr buf, int size);
  const int FileIdBothDirectoryInfo = 10, FileIdBothDirectoryRestartInfo = 11;     // each entry with its file number (hard links share one)
  const uint ATTR_DIR = 0x10, ATTR_SPARSE = 0x200, ATTR_REPARSE = 0x400, ATTR_COMPRESSED = 0x800;
  const uint TAG_SYMLINK = 0xA000000C, TAG_MOUNT = 0xA0000003;

  [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
  static extern bool GetVolumePathNameW(string file, StringBuilder vol, int len);
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
  static extern bool GetDiskFreeSpaceW(string root, out uint spc, out uint bps, out uint freeC, out uint totalC);

  static readonly HashSet<long> seenIds = new HashSet<long>();
  static void Walk(string root) {
    root = Path.GetFullPath(root);
    if (!Directory.Exists(root)) throw new Exception("That folder can't be opened.");
    // the drive's cluster size: room on the disk always comes in whole clusters, except for the small files NTFS keeps in
    // its own file table, whose "allocated" size Windows reports as their size rounded to 8 bytes (81 -> 88). Those take
    // no clusters (Explorer: "Size on disk: 0 bytes"), so they count 0.
    long walkCluster = 0;
    try { var vb = new StringBuilder(1024); uint spc, bps, fc, tc;
      if (GetVolumePathNameW(root, vb, vb.Capacity) && GetDiskFreeSpaceW(vb.ToString(), out spc, out bps, out fc, out tc)) walkCluster = (long)spc * bps; } catch { }
    o.WriteLine("ok walk " + root);
    long next = 1; Line(0, -1, 1, 0, 0, Ms(Directory.GetLastWriteTimeUtc(root).ToFileTimeUtc()), root);
    var stack = new Stack<KeyValuePair<string, long>>(); stack.Push(new KeyValuePair<string, long>(root, 0));
    IntPtr buf = Marshal.AllocHGlobal(256 * 1024);
    try {
      while (stack.Count > 0) {
        var cur = stack.Pop(); string dir = cur.Key; long me = cur.Value;
        string lp = dir.StartsWith(@"\\") ? @"\\?\UNC\" + dir.Substring(2) : @"\\?\" + dir;
        using (var h = CreateFileW(lp, 1 /* list */, 7, IntPtr.Zero, 3, 0x02000000 /* backup semantics: a folder */, IntPtr.Zero)) {
          if (h.IsInvalid) continue;                                    // no access: left out, like the app's own reading
          bool first = true;
          while (GetFileInformationByHandleEx(h, first ? FileIdBothDirectoryRestartInfo : FileIdBothDirectoryInfo, buf, 256 * 1024)) {
            first = false; int off = 0;
            while (true) {
              IntPtr e = buf + off;
              int nextOff = Marshal.ReadInt32(e, 0);
              long write = Marshal.ReadInt64(e, 24), eof = Marshal.ReadInt64(e, 40), alloc = Marshal.ReadInt64(e, 48);
              uint attr = (uint)Marshal.ReadInt32(e, 56); int nlen = Marshal.ReadInt32(e, 60); uint tag = (uint)Marshal.ReadInt32(e, 64);
              string name = Marshal.PtrToStringUni(e + 104, nlen / 2);    // FILE_ID_BOTH_DIR_INFO: short name at 70, file number at 96, name at 104
              long fid = Marshal.ReadInt64(e, 96);
              if (name != "." && name != ".." && !(me == 0 && skip.Contains(name))) {
                bool isDir = (attr & ATTR_DIR) != 0, link = (attr & ATTR_REPARSE) != 0 && (tag == TAG_SYMLINK || tag == TAG_MOUNT);
                if (!link) {                                            // links are never followed (or listed): their target is listed where it is
                  int fl = (isDir ? 1 : 0) | ((attr & ATTR_COMPRESSED) != 0 ? 2 : 0) | ((attr & ATTR_SPARSE) != 0 ? 4 : 0);
                  if (!isDir && (fl & 6) == 0 && (attr & ATTR_REPARSE) == 0 && eof > 0 && (alloc == 0 || (walkCluster > 0 && alloc % walkCluster != 0))) { fl |= 8; alloc = 0; }      // NTFS keeps small files in its own table
                  // a hard link: the same file under another name (same file number). Listed (Find has every name), but its
                  // room on the disk is counted only once, at the first name: here 0, flag 16
                  if (!isDir && fid != 0 && !seenIds.Add(fid)) { fl |= 16; alloc = 0; }
                  long id = next++;
                  Line(id, me, fl, isDir ? 0 : eof, isDir ? 0 : alloc, Ms(write), name);
                  if (isDir) stack.Push(new KeyValuePair<string, long>(Path.Combine(dir, name), id));
                }
              }
              if (nextOff == 0) break; off += nextOff;
            }
          }
        }
      }
    } finally { Marshal.FreeHGlobal(buf); }
  }

  // ------------------------------------------------------------------ mft: administrator, NTFS only
  interface IVol { void Read(long off, byte[] b, int len); }
  sealed class Img : IVol {                                            // a disk image (tests)
    readonly FileStream f; public Img(string p) { f = new FileStream(p, FileMode.Open, FileAccess.Read, FileShare.ReadWrite); }
    public void Read(long off, byte[] b, int len) { f.Seek(off, SeekOrigin.Begin); int got = 0; while (got < len) { int n = f.Read(b, got, len - got); if (n <= 0) { Array.Clear(b, got, len - got); break; } got += n; } }
  }
  [DllImport("kernel32.dll", SetLastError = true)]
  static extern bool ReadFile(SafeFileHandle h, byte[] b, int len, out int got, IntPtr ov);
  [DllImport("kernel32.dll", SetLastError = true)]
  static extern bool SetFilePointerEx(SafeFileHandle h, long dist, out long newPos, int how);
  sealed class Dev : IVol {                                            // \\.\C: — reads must start and end on the drive's sectors
    readonly SafeFileHandle h;
    public Dev(string d) {
      h = CreateFileW(@"\\.\" + d, 0x80000000 /* read */, 3, IntPtr.Zero, 3, 0, IntPtr.Zero);
      if (h.IsInvalid) { int err = Marshal.GetLastWin32Error(); throw new Exception(err == 5 ? "needs administrator" : "the drive can't be opened (" + err + ")"); }
    }
    public void Read(long off, byte[] b, int len) {
      long pos; if (!SetFilePointerEx(h, off, out pos, 0)) throw new Exception("seek failed (" + Marshal.GetLastWin32Error() + ")");
      int got; if (!ReadFile(h, b, len, out got, IntPtr.Zero)) throw new Exception("read failed (" + Marshal.GetLastWin32Error() + ")");
      if (got < len) Array.Clear(b, got, len - got);
    }
  }

  // what each file-table entry holds (kept for the base entry; extension entries add to it)
  static int[] parent; static byte[] flags; static long[] size, alloc, mtime; static string[] name; static byte[] nameNs; static bool[] used, hasData;

  static void Mft(string target) {
    IVol v; string root;
    if (File.Exists(target)) { v = new Img(target); root = target; }
    else {
      string d = target.TrimEnd('\\', '/'); if (d.Length != 2 || d[1] != ':') throw new Exception("not a drive: " + target);
      v = new Dev(d); root = d + "\\";
    }
    byte[] boot = new byte[4096]; v.Read(0, boot, 4096);
    if (Encoding.ASCII.GetString(boot, 3, 8) != "NTFS    ") throw new Exception("not NTFS");
    int bps = BitConverter.ToUInt16(boot, 0x0B); int spcRaw = boot[0x0D];
    long cluster = (long)bps * (spcRaw > 0x80 ? (1 << (256 - spcRaw)) : spcRaw);
    clusterSize = cluster;
    long mftLcn = BitConverter.ToInt64(boot, 0x30);
    sbyte cpr = (sbyte)boot[0x40];
    int rec = cpr < 0 ? 1 << (-cpr) : (int)(cpr * cluster);
    o.WriteLine("ok mft " + root);

    // the file table's own entry (0): where all its pieces are on the drive, and how big it is
    byte[] r0 = new byte[Math.Max(rec, bps)]; v.Read(mftLcn * cluster, r0, r0.Length);
    if (!Fix(r0, rec, bps)) throw new Exception("the file table's first entry is damaged");
    List<long[]> runs = null; long mftSize = 0;
    ForAttrs(r0, (t, p) => {
      if (t == 0x80 && r0[p + 8] != 0 && r0[p + 9] == 0 && BitConverter.ToInt64(r0, p + 0x10) == 0) { runs = Runs(r0, p); mftSize = BitConverter.ToInt64(r0, p + 0x30); }
    });
    if (runs == null || mftSize <= 0) throw new Exception("the file table's size can't be read");
    int total = (int)(mftSize / rec);
    parent = new int[total]; flags = new byte[total]; size = new long[total]; alloc = new long[total]; mtime = new long[total];
    name = new string[total]; nameNs = new byte[total]; used = new bool[total]; hasData = new bool[total];
    for (int i = 0; i < total; i++) { parent[i] = -1; nameNs[i] = 255; }

    // read the table piece by piece (4 MB at a time) and take what each entry says
    int chunk = Math.Max(rec, (int)Math.Max(cluster, 4 << 20) / rec * rec);
    byte[] buf = new byte[chunk]; byte[] one = new byte[rec]; int idx = 0;
    foreach (var run in runs) {
      long at = run[0] * cluster, left = run[1] * cluster;
      while (left > 0 && idx < total) {
        int n = (int)Math.Min(left, chunk); n -= n % rec; if (n <= 0) break;
        int readLen = (int)((n + bps - 1) / bps * bps);
        if (readLen > buf.Length) buf = new byte[readLen];
        v.Read(at, buf, readLen);
        for (int off = 0; off + rec <= n && idx < total; off += rec, idx++) { Buffer.BlockCopy(buf, off, one, 0, rec); Entry(idx, one, rec, bps); }
        at += n; left -= n;
      }
    }

    // the drive's top folder is entry 5; every other entry in use, with a name, is listed under its parent
    Line(5, -1, 1, 0, 0, mtime[5], root.TrimEnd('\\') + "\\");
    for (int i = 0; i < total; i++) {
      if (i == 5 || !used[i] || name[i] == null || parent[i] < 0) continue;
      if (parent[i] == 5 && skip.Contains(name[i])) continue;
      bool isDir = (flags[i] & 1) != 0;
      Line(i, parent[i], flags[i], isDir ? 0 : size[i], isDir ? 0 : alloc[i], mtime[i], name[i]);
    }
  }

  // the update-sequence fix: NTFS keeps the last two bytes of each sector elsewhere in the entry
  static bool Fix(byte[] b, int rec, int bps) {
    if (b[0] != 'F' || b[1] != 'I' || b[2] != 'L' || b[3] != 'E') return false;
    int uo = BitConverter.ToUInt16(b, 4), uc = BitConverter.ToUInt16(b, 6); if (uc < 2 || uo + uc * 2 > rec) return false;
    int stride = rec / (uc - 1);
    for (int i = 1; i < uc; i++) {
      int p = i * stride - 2; if (p + 1 >= rec) return false;
      if (b[p] != b[uo] || b[p + 1] != b[uo + 1]) return false;    // a torn entry
      b[p] = b[uo + i * 2]; b[p + 1] = b[uo + i * 2 + 1];
    }
    return true;
  }
  static void ForAttrs(byte[] b, Action<uint, int> each) {
    int p = BitConverter.ToUInt16(b, 0x14);
    while (p + 8 <= b.Length) {
      uint t = BitConverter.ToUInt32(b, p); if (t == 0xFFFFFFFF || t == 0) break;
      int len = BitConverter.ToInt32(b, p + 4); if (len <= 0 || p + len > b.Length) break;
      each(t, p); p += len;
    }
  }
  static List<long[]> Runs(byte[] b, int p) {
    var outRuns = new List<long[]>(); int q = p + BitConverter.ToUInt16(b, p + 0x20), end = p + BitConverter.ToInt32(b, p + 4); long lcn = 0;
    while (q < end && b[q] != 0) {
      int hdr = b[q], ln = hdr & 0xF, of = hdr >> 4; q++;
      long len = 0; for (int i = 0; i < ln; i++) len |= (long)b[q + i] << (8 * i); q += ln;
      long d = 0; for (int i = 0; i < of; i++) d |= (long)b[q + i] << (8 * i);
      if (of > 0 && (b[q + of - 1] & 0x80) != 0) d -= 1L << (8 * of);       // a step back on the drive
      q += of;
      if (of == 0) continue;                                                 // a hole (sparse): nothing on the drive
      lcn += d; outRuns.Add(new long[] { lcn, len });
    }
    return outRuns;
  }
  static void Entry(int idx, byte[] b, int rec, int bps) {
    if (!Fix(b, rec, bps)) return;
    int fl = BitConverter.ToUInt16(b, 0x16); if ((fl & 1) == 0) return;    // not in use
    long baseRef = BitConverter.ToInt64(b, 0x20) & 0xFFFFFFFFFFFFL;
    int me = baseRef != 0 ? (int)baseRef : idx;                              // an extension entry adds to its base entry
    if (me < 0 || me >= used.Length) return;
    if (baseRef == 0) { used[me] = true; if ((fl & 2) != 0) flags[me] |= 1; }
    ForAttrs(b, (t, p) => {
      bool nonRes = b[p + 8] != 0; int aname = b[p + 9];
      if (t == 0x10 && !nonRes) {                                            // standard information: last change
        int vo = p + BitConverter.ToUInt16(b, p + 0x14); mtime[me] = Ms(BitConverter.ToInt64(b, vo + 8));
      } else if (t == 0x30 && !nonRes) {                                     // a name (and its folder)
        int vo = p + BitConverter.ToUInt16(b, p + 0x14); int ns = b[vo + 0x41], nl = b[vo + 0x40];
        int rank = ns == 1 || ns == 3 ? 0 : ns == 0 ? 1 : 2;                // Windows names before POSIX, short DOS names last
        if (rank < nameNs[me]) {
          nameNs[me] = (byte)rank; parent[me] = (int)(BitConverter.ToInt64(b, vo) & 0xFFFFFFFFFFFFL);
          name[me] = Encoding.Unicode.GetString(b, vo + 0x42, nl * 2);
          if (!hasData[me]) size[me] = BitConverter.ToInt64(b, vo + 0x30);
        }
      } else if (t == 0x80) {                                                // the content (and other streams' room on the drive)
        bool main = aname == 0;
        if (!nonRes) { if (main) { size[me] = BitConverter.ToUInt32(b, p + 0x10); hasData[me] = true; flags[me] |= 8; } return; }
        if (!main) {                                                         // another stream: only the clusters it really has (holes
          long c = 0; foreach (var r in Runs(b, p)) c += r[1];               // take nothing; some, like $BadClus's, are all hole)
          alloc[me] += c * clusterSize; return;
        }
        if (BitConverter.ToInt64(b, p + 0x10) != 0) return;                 // a later piece of a long list: sizes are in the first
        int af = BitConverter.ToUInt16(b, p + 0x0C); bool packed = (af & 0x0001) != 0, sparse = (af & 0x8000) != 0;
        long a = BitConverter.ToInt64(b, p + 0x28);
        if ((packed || sparse) && BitConverter.ToUInt16(b, p + 0x20) >= 0x48) a = BitConverter.ToInt64(b, p + 0x40);    // what really takes room
        alloc[me] += a;
        { size[me] = BitConverter.ToInt64(b, p + 0x30); hasData[me] = true; flags[me] = (byte)((flags[me] & ~8) | (packed ? 2 : 0) | (sparse ? 4 : 0)); }
      }
    });
  }
}
