import { SharedResource } from '@/types';

// Pre-packaged comprehensive content for initial university resources
export const RESOURCE_FULL_CONTENTS: Record<string, string> = {
  res_401: `# Top 75 LeetCode Patterns & Python Solutions Cheatsheet
Curated by Sarah Jenkins (Senior Mentor @ Google)
MentorLink University Peer Network

------------------------------------------------------------

1. Two Pointers Pattern
Used for searching pairs in sorted arrays or palindrome verification.
- Time Complexity: O(N)
- Space Complexity: O(1)

def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        current_sum = nums[left] + nums[right]
        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            left += 1
        else:
            right -= 1
    return []

------------------------------------------------------------

2. Sliding Window Pattern
Used for contiguous subarrays and longest substrings with k distinct characters.
- Key Formula: window_len = right - left + 1

def max_sub_array_of_size_k(k: int, arr: list[int]) -> int:
    max_sum, window_sum, window_start = 0, 0, 0
    for window_end in range(len(arr)):
        window_sum += arr[window_end]
        if window_end >= k - 1:
            max_sum = max(max_sum, window_sum)
            window_sum -= arr[window_start]
            window_start += 1
    return max_sum

------------------------------------------------------------

3. Fast & Slow Pointers (Floyd's Cycle Finding)
Used for linked list cycles and middle element identification.
- Cycle Detection: fast = fast.next.next, slow = slow.next

4. Top K Elements (Heap / Priority Queue)
- Min-heap of size K for K largest elements: O(N log K)
- Max-heap of size K for K smallest elements

5. Dynamic Programming: 0/1 Knapsack
- State transition: dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]])
`,

  res_402: `% FAANG One-Page Tech Resume Template (LaTeX)
% Curated by Sarah Jenkins (Google SWE)
\\documentclass[letterpaper,10pt]{article}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

\\begin{document}

\\begin{center}
    \\textbf{\\Huge \\scshape Alex Chen} \\\\ \\vspace{1pt}
    \\small 555-019-2834 $|$ alex.chen@university.edu $|$
    linkedin.com/in/alexchen $|$ github.com/alexchen
\\end{center}

\\section{Education}
\\textbf{University of Engineering and Technology} \\hfill Expected May 2027 \\\\
Bachelor of Science in Computer Science; Minor in Mathematics \\hfill GPA: 3.92/4.00

\\section{Experience}
\\textbf{Software Engineering Intern} \\hfill June 2026 -- August 2026 \\\\
\\textit{Stripe -- Infrastructure Team} \\hfill San Francisco, CA
\\begin{itemize}[noitemsep,topsep=0pt]
    \\item Designed and shipped distributed idempotency key layer handling 120k requests/sec.
    \\item Reduced latency by 28% through Redis connection pooling and pipelining.
\\end{itemize}

\\section{Technical Skills}
\\textbf{Languages:} Python, TypeScript, Go, C++, SQL, Java \\\\
\\textbf{Frameworks:} React, Next.js, Node.js, FastAPI, Docker, Kubernetes

\\end{document}
`,

  res_403: `# CS 301: Distributed Systems Core Lecture Notes
Author: Michael Chang (Senior Research Fellow @ Autonomous Systems Lab)

------------------------------------------------------------

1. The CAP Theorem
In any asynchronous network subjected to network partitions:
- Consistency (Linearizability): Every read receives the most recent write.
- Availability: Every non-failing node returns a non-error response.
- Partition Tolerance: The system functions despite dropped network packets.
Rule: You must choose either CP or AP during a network split.

2. Raft Consensus Algorithm
Raft decomposes consensus into three independent sub-problems:
- Leader Election: Heartbeat timeouts, randomized election timer (150ms-300ms).
- Log Replication: AppendEntries RPCs with term checks.
- Safety: Election restriction ensures newly elected leaders have all committed entries.

3. Logical & Vector Clocks
- Lamport Timestamps: L(e') = max(L(e), L_msg) + 1
- Vector Clocks: Detects true causality vs concurrent writes.
`,

  res_404: `# Deep Learning & LLM Research Roadmap (Freshman to Grad)
Author: Priya Patel (Stanford NLP Lab)

------------------------------------------------------------

Phase 1: Mathematical Foundations (Weeks 1 - 4)
- Matrix Calculus & Jacobians (Linear Algebra, Eigenvalues, SVD)
- Multivariable Optimization: SGD, AdamW, Warmup & Cosine Annealing
- Probability & Information Theory: Entropy, KL-Divergence, Cross-Entropy

Phase 2: PyTorch Deep Dive (Weeks 5 - 8)
- Writing custom nn.Module, autograd hooks, and tensor broadcasting
- Building Multi-Head Self-Attention from scratch:
  Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V

Phase 3: Modern Transformer Architectures (Weeks 9 - 14)
- Rotary Position Embeddings (RoPE)
- Grouped-Query Attention (GQA) & FlashAttention-2
- Parameter-Efficient Fine-Tuning: LoRA, QLoRA, and DPO
`,

  res_405: `# Complete System Design Cheatsheet: High-Scalability Architectures
Author: Sarah Jenkins & MentorLink Senior Staff

------------------------------------------------------------

1. Architectural Building Blocks
- Reverse Proxy / Load Balancer: Nginx, Envoy, Cloudflare (Round-robin, Least connections).
- Consistent Hashing: Virtual nodes prevent hotspots during cluster scaling.
- Caching Strategies:
  * Cache-Aside (Lazy Loading): Read from cache; on miss, read DB and populate cache.
  * Write-Through: Write to cache and DB simultaneously.
  * Write-Behind: Write to cache; async batch flush to DB.

2. Database Partitioning & Sharding
- Horizontal Partitioning by User ID Hash vs Geographic Region.
- Solving Cross-Shard Joins via Denormalization and CQRS.
`,

  res_406: `# Midterm & Final Exam Solutions: Algorithms & Data Structures
MentorLink Peer Tutoring Network

------------------------------------------------------------

Problem 1: Master Theorem for Divide-and-Conquer
Form: T(n) = a T(n/b) + f(n)
- Case 1: f(n) = O(n^(log_b(a) - eps)) => T(n) = Theta(n^(log_b a))
- Case 2: f(n) = Theta(n^(log_b a) * log^k n) => T(n) = Theta(n^(log_b a) * log^(k+1) n)
- Case 3: f(n) = Omega(n^(log_b(a) + eps)) => T(n) = Theta(f(n))

Problem 2: Dijkstra vs Bellman-Ford
- Dijkstra: Greedy, non-negative edge weights only. O((V + E) log V) with min-heap.
- Bellman-Ford: DP-based, detects negative weight cycles. O(V * E).
`
};

function sanitizePdfText(str: string): string {
  // Replace non-ASCII chars cleanly and escape PDF string parentheses/backslashes
  return str
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapTextLines(text: string, maxChars = 84): string[] {
  const result: string[] = [];
  const rawLines = text.split(/\r?\n/);
  for (const raw of rawLines) {
    if (raw.length <= maxChars) {
      result.push(raw);
      continue;
    }
    let remaining = raw;
    while (remaining.length > maxChars) {
      let splitIdx = remaining.lastIndexOf(' ', maxChars);
      if (splitIdx <= 10) splitIdx = maxChars;
      result.push(remaining.slice(0, splitIdx));
      remaining = remaining.slice(splitIdx).trimStart();
    }
    if (remaining.length > 0) result.push(remaining);
  }
  return result;
}

/**
 * Generates a valid multi-line PDF 1.4 document Blob using standard Helvetica font
 * with exact byte offsets in the xref table so any browser or PDF reader opens it cleanly.
 */
function buildValidPdfBlob(title: string, metaLine: string, bodyText: string): Blob {
  const lines = [
    ...wrapTextLines(title.toUpperCase(), 74),
    ...wrapTextLines(metaLine, 84),
    '====================================================================================',
    ...wrapTextLines(bodyText, 84),
  ];

  const linesPerPage = 46;
  const pages: string[][] = [];
  for (let i = 0; i < lines.length; i += linesPerPage) {
    pages.push(lines.slice(i, i + linesPerPage));
  }
  if (pages.length === 0) pages.push(['MentorLink Resource']);

  const objects: string[] = [];
  // Obj 1: Catalog, Obj 2: Pages, Obj 3: Font Helvetica
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  const pageObjIds: number[] = [];
  let nextObjId = 4;
  for (let p = 0; p < pages.length; p++) {
    pageObjIds.push(nextObjId);
    nextObjId += 2; // page obj + content stream obj
  }

  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`
  );
  objects.push(
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  );

  for (let p = 0; p < pages.length; p++) {
    const pageObjId = pageObjIds[p];
    const contentObjId = pageObjId + 1;
    const pageLines = pages[p];

    const streamOps: string[] = ['BT', '/F1 10 Tf', '50 745 Td', '14 TL'];
    pageLines.forEach((line, idx) => {
      const safe = sanitizePdfText(line);
      if (idx === 0) {
        streamOps.push(`(${safe}) Tj`);
      } else {
        streamOps.push(`T* (${safe}) Tj`);
      }
    });
    streamOps.push('ET');
    const streamBody = streamOps.join('\n');

    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamBody.length} >>\nstream\n${streamBody}\nendstream\nendobj\n`
    );
  }

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let offset = 0;

  const header = '%PDF-1.4\n';
  const headerBytes = encoder.encode(header);
  chunks.push(headerBytes);
  offset += headerBytes.length;

  const xrefOffsets: number[] = [0];
  for (const objStr of objects) {
    xrefOffsets.push(offset);
    const bytes = encoder.encode(objStr);
    chunks.push(bytes);
    offset += bytes.length;
  }

  const xrefStart = offset;
  let xrefStr = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    xrefStr += `${String(xrefOffsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  chunks.push(encoder.encode(xrefStr + trailer));

  const totalLength = chunks.reduce((acc, c) => acc + c.length, 0);
  const merged = new Uint8Array(totalLength);
  let pos = 0;
  for (const c of chunks) {
    merged.set(c, pos);
    pos += c.length;
  }

  return new Blob([merged], { type: 'application/pdf' });
}

function decodeDataUrlText(dataUrl: string): string | null {
  try {
    if (dataUrl.startsWith('data:text/')) {
      const idx = dataUrl.indexOf(',');
      if (idx !== -1) {
        const meta = dataUrl.slice(0, idx);
        const payload = dataUrl.slice(idx + 1);
        if (meta.includes(';base64')) {
          return atob(payload);
        }
        return decodeURIComponent(payload);
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function getResourceContent(res: SharedResource): string {
  if (res.content) return res.content;
  if (RESOURCE_FULL_CONTENTS[res.id]) return RESOURCE_FULL_CONTENTS[res.id];
  if (res.downloadUrl) {
    const decoded = decodeDataUrlText(res.downloadUrl);
    if (decoded) return decoded;
  }
  return `# ${res.title}\n\nCategory: ${res.category}\nAuthor: ${res.authorName} (${res.authorRole})\n\n${res.description}\n\nTopics Covered:\n${res.tags.map((t) => `- ${t}`).join('\n')}\n\nProvided by MentorLink University Peer Mentorship Network`;
}

// Convert uploaded base64 Data URL to a valid Blob when present
function dataUrlToBlob(dataUrl: string): Blob | null {
  try {
    const [header, data] = dataUrl.split(',');
    if (!header || !data) return null;
    const mimeMatch = header.match(/data:([^;]+)(;base64)?/);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    if (header.includes(';base64')) {
      const bin = atob(data);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: mime });
    }
    return new Blob([decodeURIComponent(data)], { type: mime });
  } catch {
    return null;
  }
}

// Generate real valid client-side downloadable & viewable Blob
export function createResourceBlob(res: SharedResource): { blob: Blob; filename: string } {
  const ext = res.fileType.toLowerCase();
  const safeTitle = res.title.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 48);
  const filename = `${safeTitle}.${ext}`;

  // If user uploaded a real binary file (PDF/ZIP/DOCX) via base64 Data URL, reconstruct its exact Blob
  if (res.downloadUrl && res.downloadUrl.startsWith('data:') && !res.downloadUrl.startsWith('data:text/plain')) {
    const uploadedBlob = dataUrlToBlob(res.downloadUrl);
    if (uploadedBlob) {
      return { blob: uploadedBlob, filename };
    }
  }

  const content = getResourceContent(res);

  if (res.fileType === 'PDF') {
    const metaLine = `Author: ${res.authorName} (${res.authorRole}) | Category: ${res.category}`;
    return {
      blob: buildValidPdfBlob(res.title, metaLine, content),
      filename: `${safeTitle}.pdf`,
    };
  }

  if (res.fileType === 'MD') {
    return {
      blob: new Blob([content], { type: 'text/markdown;charset=utf-8' }),
      filename: `${safeTitle}.md`,
    };
  }

  return {
    blob: new Blob([content], { type: 'text/plain;charset=utf-8' }),
    filename: res.fileType === 'ZIP' ? `${safeTitle}.txt` : `${safeTitle}.${ext}`,
  };
}
