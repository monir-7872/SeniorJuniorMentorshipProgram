import { SharedResource } from '@/types';

// Pre-packaged comprehensive content for initial university resources
export const RESOURCE_FULL_CONTENTS: Record<string, string> = {
  res_401: `# Top 75 LeetCode Patterns & Python Solutions Cheatsheet
**Curated by Sarah Jenkins (Senior Mentor @ Google)**
*MentorLink University Peer Network*

---

## 1. Two Pointers Pattern
Used for searching pairs in sorted arrays or palindrome verification.
- **Time Complexity:** O(N)
- **Space Complexity:** O(1)

\`\`\`python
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
\`\`\`

---

## 2. Sliding Window Pattern
Used for contiguous subarrays, longest substrings with k distinct characters.
- **Key Formula:** \`window_len = right - left + 1\`

\`\`\`python
def max_sub_array_of_size_k(k: int, arr: list[int]) -> int:
    max_sum, window_sum = 0, 0
    window_start = 0
    for window_end in range(len(arr)):
        window_sum += arr[window_end]
        if window_end >= k - 1:
            max_sum = max(max_sum, window_sum)
            window_sum -= arr[window_start]
            window_start += 1
    return max_sum
\`\`\`

---

## 3. Fast & Slow Pointers (Floyd's Cycle Finding)
Used for linked list cycles and middle element identification.
- **Cycle Detection:** \`fast = fast.next.next\`, \`slow = slow.next\`

---

## 4. Top K Elements (Heap / Priority Queue)
- Min-heap of size K for K largest elements: \`O(N log K)\`
- Max-heap of size K for K smallest elements

---

## 5. Dynamic Programming: 0/1 Knapsack
State definition: \`dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]])\`
`,

  res_402: `% FAANG One-Page Tech Resume Template (LaTeX)
% Curated by Sarah Jenkins (Google SWE)
\\documentclass[letterpaper,10pt]{article}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}

\\begin{document}

\\begin{center}
    \\textbf{\\Huge \\scshape Alex Chen} \\\\ \\vspace{1pt}
    \\small 555-019-2834 $|$ \\href{mailto:alex.chen@university.edu}{\\underline{alex.chen@university.edu}} $|$ 
    \\href{https://linkedin.com/in/alexchen}{\\underline{linkedin.com/in/alexchen}} $|$
    \\href{https://github.com/alexchen}{\\underline{github.com/alexchen}}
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
**Author: Michael Chang (Senior Research Fellow @ Autonomous Systems Lab)**

---

## 1. The CAP Theorem
In any asynchronous network subjected to network partitions:
- **Consistency (Linearizability):** Every read receives the most recent write.
- **Availability:** Every non-failing node returns a non-error response.
- **Partition Tolerance:** The system functions despite dropped network packets.
*Rule: You must choose either CP or AP during a network split.*

---

## 2. Raft Consensus Algorithm
Raft decomposes consensus into three independent sub-problems:
1. **Leader Election:** Heartbeat timeouts, randomized election timer (150ms-300ms).
2. **Log Replication:** AppendEntries RPCs with term checks.
3. **Safety:** Election restriction ensures newly elected leaders have all committed entries.

---

## 3. Logical & Vector Clocks
- **Lamport Timestamps:** Provides partial causal ordering: \`L(e') = max(L(e), L_msg) + 1\`
- **Vector Clocks:** Solves concurrency ambiguity; detects true causality vs concurrent writes.
`,

  res_404: `# Deep Learning & LLM Research Roadmap (Freshman to Grad)
**Author: Priya Patel (Stanford NLP Lab)**

---

## Phase 1: Mathematical Foundations (Weeks 1 - 4)
- Matrix Calculus & Jacobians (Grant Sanderson / 3Blue1Brown)
- Multivariable Optimization: SGD, AdamW, Learning Rate Warmup & Cosine Annealing
- Probability & Information Theory: Entropy, KL-Divergence, Cross-Entropy

---

## Phase 2: PyTorch Deep Dive (Weeks 5 - 8)
- Writing custom \`nn.Module\`, autograd hooks, and tensor dimensions.
- Building Multi-Head Self-Attention from scratch without helper libraries:
  \`Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V\`

---

## Phase 3: Modern Transformer Architectures (Weeks 9 - 14)
- Rotary Position Embeddings (RoPE)
- Grouped-Query Attention (GQA) & FlashAttention-2
- Parameter-Efficient Fine-Tuning: LoRA, QLoRA, and DPO (Direct Preference Optimization)
`,

  res_405: `# Complete System Design Cheatsheet: High-Scalability Architectures
**Author: Sarah Jenkins & MentorLink Senior Staff**

---

## 1. Architectural Building Blocks
- **Reverse Proxy / Load Balancer:** Nginx, Envoy, Cloudflare. Algorithms: Round-robin, Least connections, IP Hash.
- **Consistent Hashing:** Virtual nodes avoid hotspots when nodes join or leave a cluster.
- **Cache Strategies:**
  - *Cache-Aside (Lazy Loading):* Read from cache; on miss, read DB and populate cache.
  - *Write-Through:* Write to cache and DB simultaneously.
  - *Write-Behind:* Write to cache; async batch flush to DB.

---

## 2. Database Partitioning & Sharding
- Horizontal Partitioning by User ID Hash vs Geographic Region.
- Solving Cross-Shard Joins via Denormalization and CQRS (Command Query Responsibility Segregation).
`,

  res_406: `# Midterm & Final Exam Solutions: Algorithms & Data Structures
**MentorLink Peer Tutoring Network**

---

## Problem 1: Master Theorem for Divide-and-Conquer
Form: \`T(n) = a T(n/b) + f(n)\`
- Case 1: \`f(n) = O(n^{log_b(a) - eps})\` => \`T(n) = Theta(n^{log_b a})\`
- Case 2: \`f(n) = Theta(n^{log_b a} * log^k n)\` => \`T(n) = Theta(n^{log_b a} * log^{k+1} n)\`
- Case 3: \`f(n) = Omega(n^{log_b(a) + eps})\` => \`T(n) = Theta(f(n))\`

---

## Problem 2: Dijkstra vs Bellman-Ford
- **Dijkstra:** Greedy, non-negative edge weights only. \`O((V + E) log V)\` with min-heap.
- **Bellman-Ford:** DP-based, detects negative weight cycles. \`O(V * E)\`.
`
};

export function getResourceContent(res: SharedResource): string {
  if (res.content) return res.content;
  if (RESOURCE_FULL_CONTENTS[res.id]) return RESOURCE_FULL_CONTENTS[res.id];
  return `# ${res.title}\n\n**Category:** ${res.category}\n**Author:** ${res.authorName} (${res.authorRole})\n\n---\n\n${res.description}\n\n## Topics Covered\n${res.tags.map(t => `- ${t}`).join('\n')}\n\n*Provided by MentorLink University Peer Mentorship Network*`;
}

// Generate valid client-side downloadable Blob
export function createResourceBlob(res: SharedResource): { blob: Blob; filename: string } {
  const content = getResourceContent(res);
  const ext = res.fileType.toLowerCase();
  const safeTitle = res.title.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 40);
  const filename = `${safeTitle}.${ext}`;

  if (res.fileType === 'PDF') {
    // Generate styled printable HTML document for instant browser rendering and PDF export
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${res.title} - MentorLink</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #1e293b; }
    h1 { color: #312e81; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; }
    h2 { color: #4338ca; margin-top: 28px; }
    pre { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; overflow-x: auto; font-family: monospace; }
    code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; }
    .meta { background: #eef2ff; border-left: 4px solid #6366f1; padding: 12px 16px; margin: 20px 0; border-radius: 0 8px 8px 0; font-size: 0.95em; }
    @media print { body { max-width: 100%; margin: 0; padding: 0; } }
  </style>
</head>
<body>
  <h1>${res.title}</h1>
  <div class="meta">
    <strong>Author:</strong> ${res.authorName} (${res.authorRole})<br>
    <strong>Category:</strong> ${res.category} | <strong>Tags:</strong> ${res.tags.join(', ')}<br>
    <strong>MentorLink University Resource Library</strong>
  </div>
  <pre>${content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
</body>
</html>`;
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: `${safeTitle}.html`,
    };
  }

  return {
    blob: new Blob([content], { type: 'text/markdown;charset=utf-8' }),
    filename,
  };
}
