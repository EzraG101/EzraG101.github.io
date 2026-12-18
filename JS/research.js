// Example (set arxiv as "[PDF]" or "In Progress" if paper is expository)

const paperNum = {
  title: "Paper Title",
  arxiv: "arXiv:####.#####",
  link: "https://website.com/paper",
  description: "Math blah blah \\(math \\ne 7\\)",
};

// List of papers below.

// On paper addition, make a new JavaScript object as above.
// Add paperNum to FRONT of research_papers or exposit_papers for it to be visible.
// You can crtl + f to find these ^

// psst don't forget the comma after every attribute ;)

const paper5 = {
  title: "An Overview of the Arf Invariant",
  arxiv: "[PDF]",
  link: "papers/20251215.pdf",
  description: "In this paper, we present three starkly different but equivalent definitions of the Arf invariant for knots. First, we define it using a quadratic form over \\(\\mathbb Z / 2\\). Then, we take an approach using pass-moves and pass-equivalence. Lastly, we give a definition in terms of the Alexander Polynomial. We conclude by using our different definitions to prove the Arf invariant is a concordance invariant of knots.",
};

const paper4 = {
  title: "The Rectifiability Theorem for Varifolds",
  arxiv: "[PDF]",
  link: "papers/20250512.pdf",
  description: "In this paper, we introduce rectifiable and general varifolds. Then, we prove the first rectifiability theorem, which connects both notions.",
};

const paper3 = {
  title: "Applications of Morse Theory to Algebraic Topology",
  arxiv: "[PDF]",
  link: "papers/20250506.pdf",
  description: "In this paper, we present Morse theory and use it to prove several classical results from algebraic topology. More specifically, we compute the (co)homology of \\(\\mathbb C P^n\\) and \\(\\Omega S^n\\) and prove the Freudenthal suspension theorem.",
};

const paper2 = {
  title: "Constructing Braid Invariants via Representations",
  arxiv: "[PDF]",
  link: "papers/20251208.pdf",
  description: "In this paper, we introduce braids and the braid group. Using tools from linear algebra, we construct representations of the braid group and use them to obtain braid invariants. We conclude with an example of how to use our results to distinguish two particular braids.",
};

const paper1 = {
  title:
    "Simple Eigenvalues and Non-vanishing Eigenvectors of the Anderson Model",
  arxiv: "Analysis and Mathematical Physics",
  link: "https://link.springer.com/article/10.1007/s13324-026-01280-w?utm_source=rct_congratemailt&utm_medium=email&utm_campaign=oa_20261113&utm_content=10.1007/s13324-026-01280-w",
  description: "Watch me talk about these results at the USC Graduate Colloquium on my Youtube Channel: <a href='https://youtu.be/2KGWdXYC0xM'>BeneathTheCurve</a>. </br> In this paper, we study spectral conditions on a randomly defined matrix on a graph, \\(G\\). Specifically, we construct a random matrix by adding a diagonal matrix,\\(V\\), with random i.i.d entries to the Laplacian matrix, \\(\\Delta\\), of the graph. We call a \\(V\\) good if \\(\\Delta+tV\\) has simple eigenvalues and non-vanishing eigenvectors for all but finitely many \\(t\\in\\mathbb R\\). Otherwise, we call \\(V\\) bad. We prove results on \\(\\mathbb P(V\\) is good\\()\\) for different probability distributions.",
};

// Add HERE

const research_papers = [paper1];
const exposit_papers = [paper2, paper3, paper4, paper5];
