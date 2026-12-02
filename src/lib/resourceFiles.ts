import { jsPDF } from 'jspdf';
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
  - Cache-Aside (Lazy Loading): Read from cache; on miss, read DB and populate cache.
  - Write-Through: Write to cache and DB simultaneously.
  - Write-Behind: Write to cache; async batch flush to DB.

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

function toAsciiSafe(str: string): string {
  return str.replace(/[^\x20-\x7E\r\n]/g, ' ');
}

function buildJsPdfBlob(title: string, metaLine: string, bodyText: string): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const marginLeft = 48;
  const maxWidth = 516;
  const pageHeight = doc.internal.pageSize.getHeight();
  const bottomLimit = pageHeight - 48;
  let y = 54;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  const titleLines = doc.splitTextToSize(toAsciiSafe(title || 'MentorLink Resource'), maxWidth);
  doc.text(titleLines, marginLeft, y);
  y += titleLines.length * 18 + 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(90, 90, 110);
  const metaLines = doc.splitTextToSize(toAsciiSafe(metaLine), maxWidth);
  doc.text(metaLines, marginLeft, y);
  y += metaLines.length * 13 + 8;

  doc.setDrawColor(180, 180, 200);
  doc.line(marginLeft, y, marginLeft + maxWidth, y);
  y += 16;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 30);

  const rawParagraphs = toAsciiSafe(bodyText || 'No content available.').split(/\r?\n/);
  for (const rawLine of rawParagraphs) {
    const wrapped = rawLine.trim().length === 0 ? [' '] : doc.splitTextToSize(rawLine, maxWidth);
    for (const line of wrapped) {
      if (y > bottomLimit) {
        doc.addPage();
        y = 54;
      }
      if (line.trim().length > 0) {
        doc.text(line, marginLeft, y);
      }
      y += 14;
    }
  }

  return doc.output('blob');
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
  if (res.content && res.content.trim().length > 0) return res.content;
  if (RESOURCE_FULL_CONTENTS[res.id]) return RESOURCE_FULL_CONTENTS[res.id];
  if (res.downloadUrl) {
    const decoded = decodeDataUrlText(res.downloadUrl);
    if (decoded && decoded.trim().length > 0) return decoded;
  }
  return `# ${res.title}\n\nCategory: ${res.category}\nAuthor: ${res.authorName} (${res.authorRole})\n\n${res.description}\n\nTopics Covered:\n${res.tags.map((t) => `- ${t}`).join('\n')}\n\nProvided by MentorLink University Peer Mentorship Network`;
}

// Convert uploaded base64 Data URL to a valid Blob when present and non-empty
function dataUrlToBlob(dataUrl: string): Blob | null {
  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return null;
    const header = dataUrl.slice(0, commaIdx);
    const data = dataUrl.slice(commaIdx + 1).trim();
    if (!data) return null;

    const mimeMatch = header.match(/data:([^;]+)(;base64)?/i);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';

    if (/;base64/i.test(header)) {
      const bin = atob(data);
      if (bin.length === 0) return null;
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      // Verify PDF header if claiming application/pdf
      if (mime.toLowerCase() === 'application/pdf') {
        const sig = String.fromCharCode(...arr.slice(0, 5));
        if (sig !== '%PDF-') return null;
      }
      return new Blob([arr], { type: mime });
    }

    const decoded = decodeURIComponent(data);
    if (!decoded) return null;
    return new Blob([decoded], { type: mime });
  } catch {
    return null;
  }
}

// Generate real valid client-side downloadable & viewable Blob
export function createResourceBlob(res: SharedResource): { blob: Blob; filename: string } {
  const normalizedType = (res.fileType || 'TXT').toUpperCase();
  const ext = normalizedType.toLowerCase();
  const safeBase = (res.title || 'MentorLink_Resource')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .substring(0, 48) || 'MentorLink_Resource';

  // If user uploaded a real binary file via base64 Data URL, reconstruct its exact Blob when valid
  if (
    res.downloadUrl &&
    res.downloadUrl.startsWith('data:') &&
    !res.downloadUrl.startsWith('data:text/plain')
  ) {
    const uploadedBlob = dataUrlToBlob(res.downloadUrl);
    if (uploadedBlob && uploadedBlob.size > 0) {
      return { blob: uploadedBlob, filename: `${safeBase}.${ext}` };
    }
  }

  const content = getResourceContent(res);

  if (normalizedType === 'PDF') {
    const metaLine = `Author: ${res.authorName} (${res.authorRole}) | Category: ${res.category}`;
    return {
      blob: buildJsPdfBlob(res.title, metaLine, content),
      filename: `${safeBase}.pdf`,
    };
  }

  if (normalizedType === 'MD') {
    return {
      blob: new Blob([content], { type: 'text/markdown;charset=utf-8' }),
      filename: `${safeBase}.md`,
    };
  }

  return {
    blob: new Blob([content], { type: 'text/plain;charset=utf-8' }),
    filename: normalizedType === 'ZIP' ? `${safeBase}.txt` : `${safeBase}.${ext}`,
  };
}