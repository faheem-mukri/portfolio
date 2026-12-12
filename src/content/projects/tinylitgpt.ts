import type { ProjectCaseStudy } from "./types";

export const tinyLitGptProject: ProjectCaseStudy = {
  slug: "tinylitgpt",
  number: "03",
  title: "TinyLitGPT",
  category: "Artificial Intelligence / Machine Learning",
  shortDescription:
    "~50M-parameter decoder-only transformer language model implemented from scratch in PyTorch to study tokenization, causal self-attention, training dynamics, and sampling.",
  status: {
    label: "Educational / Open Source",
    state: "completed",
    summary:
      "Complete PyTorch implementation covering SentencePiece BPE tokenization, dataset prep, 8-layer GPT training loop, generation sampling, and technical documentation.",
  },
  links: {
    github: "https://github.com/faheem-mukri/tinylitgpt",
  },
  featuredStack: ["Python", "PyTorch", "Transformers", "SentencePiece"],
  keyAreas: [
    "Tokenization",
    "Transformer architecture",
    "Self-attention",
    "Model training",
    "Text generation",
    "Dataset preparation",
  ],
  bentoVariant: "tinylitgpt",
  overview:
    "TinyLitGPT is an educational ~50M-parameter GPT language model built without high-level transformer wrappers. Every layer—from SentencePiece BPE vocabulary training and causal masking to multi-head self-attention, pre-LayerNorm residual blocks, and temperature/top-k sampling—is written cleanly in ~100 lines of core PyTorch.",
  problemAndMotivation: [
    "Using high-level libraries like HuggingFace transformers abstracts away the tensor shapes, masking mechanics, and gradient behavior that actually make autoregressive models work.",
    "TinyLitGPT was built to bridge the gap between transformer theory and runnable code: small enough to train locally on a single GPU (~1 GB VRAM) while large enough (~50M parameters) to generate coherent short stories.",
  ],
  goals: [
    "Implement scaled dot-product causal self-attention, multi-head projection, and pre-LayerNorm blocks explicitly in PyTorch.",
    "Train a custom 10,000-token SentencePiece BPE tokenizer over clean narrative and encyclopedic corpora.",
    "Document empirical trade-offs around vocabulary sizing, context window length (block_size), and dataset quality.",
  ],
  features: [
    {
      title: "From-Scratch Causal GPT Architecture (model/gpt.py)",
      detail:
        "8 transformer blocks, 8 attention heads, 512 embedding dimension, 4x ReLU feed-forward expansion, and lower-triangular tril causal masking.",
      status: "implemented",
    },
    {
      title: "Custom SentencePiece BPE Tokenizer",
      detail:
        "10k-subword vocabulary trained across TinyStories and filtered WikiText (~30k documents, ~10M tokens).",
      status: "implemented",
    },
    {
      title: "Autoregressive Training Loop & Checkpointing",
      detail:
        "AdamW optimizer (lr 3e-4), gradient norm clipping at 1.0, periodic validation reporting, and 1000-step checkpoint persistence.",
      status: "implemented",
    },
    {
      title: "Configurable Text Sampling (generate.py)",
      detail:
        "Next-token generation supporting temperature scaling and top-k filtering on GPU or CPU.",
      status: "implemented",
    },
    {
      title: "In-Repo Architecture & Observation Notes",
      detail:
        "Seven technical markdown guides (attention, theory, tokenization, training, sampling, experiments, and empirical observations).",
      status: "implemented",
    },
  ],
  stackGroups: [
    {
      layer: "Deep Learning",
      items: ["Python", "PyTorch 2.5.1", "torch.nn.functional"],
    },
    {
      layer: "Tokenization & Data",
      items: ["SentencePiece 0.2.1 (BPE)", "HuggingFace datasets 2.19.0", "NumPy", "tqdm"],
    },
    {
      layer: "Architecture Specs",
      items: ["~50M Parameters", "d_model = 512", "8 Layers · 8 Heads", "128 Token Context"],
    },
  ],
  architecture: {
    summary:
      "Raw text is segmented into 10k BPE token IDs via SentencePiece, combined with learned positional embeddings up to block_size=128, passed through 8 Pre-LayerNorm transformer blocks, and projected onto vocabulary logits for cross-entropy next-token prediction.",
    nodes: [
      {
        id: "corpus",
        label: "TinyStories + WikiText",
        sublabel: "~30k Docs · ~10M Tokens",
        layer: "data",
      },
      {
        id: "bpe",
        label: "SentencePiece BPE",
        sublabel: "10,000 Subword Vocab",
        layer: "worker",
      },
      {
        id: "embed",
        label: "Token + Position Embeddings",
        sublabel: "d_model = 512 · block_size = 128",
        layer: "server",
      },
      {
        id: "blocks",
        label: "8x Transformer Blocks",
        sublabel: "LN → 8-Head Causal Attn → LN → FFN(2048)",
        layer: "server",
      },
      {
        id: "head",
        label: "LM Head + Cross-Entropy",
        sublabel: "Logits (B×T, 10k) · AdamW · Grad Clip 1.0",
        layer: "client",
      },
    ],
    edges: [
      { from: "corpus", to: "bpe", label: "prepare_data.py" },
      { from: "bpe", to: "embed", label: "(B, T) token IDs" },
      { from: "embed", to: "blocks", label: "(B, T, 512)" },
      { from: "blocks", to: "head", label: "ln_f → Linear(512, 10000)" },
    ],
    flowSteps: [
      "Input text is encoded into subword IDs of shape (batch_size=4, seq_len<=128) and paired with shifted target sequences y.",
      "Token embeddings and learned position embeddings are summed and routed through 8 sequential Block modules.",
      "Each Head projects queries, keys, and values (head_size=64), scales attention scores by 1/sqrt(d), applies a lower-triangular -inf mask, and weights values via softmax.",
      "Concatenated head outputs pass through a residual projection and a 4x feed-forward network (512 → 2048 → 512) with Pre-LayerNorm.",
      "Final logits are flattened to (B*T, vocab_size) to compute cross-entropy loss against target tokens; gradients are clipped to norm 1.0 before AdamW steps.",
    ],
  },
  engineeringDecisions: [
    {
      decision: "10,000-token SentencePiece BPE vocabulary instead of character-level or 50k GPT vocab",
      rationale:
        "Character-level sequences dilute the 128-token context window, whereas a 50k vocabulary would bloat embedding parameters relative to a 50M-parameter model.",
      tradeoff:
        "Covers ~99% of common English words cleanly within a compact embedding matrix while splitting rare words into subwords.",
    },
    {
      decision: "Pre-LayerNorm (x + sa(ln1(x))) instead of Post-LayerNorm",
      rationale:
        "Normalizing before attention and feed-forward sublayers stabilizes gradient flow across 8 stacked blocks without requiring heavy learning-rate warmup.",
      tradeoff:
        "Requires an additional final LayerNorm (ln_f) right before the lm_head output projection.",
    },
    {
      decision: "128-token context window (block_size = 128) and batch_size = 4",
      rationale:
        "Keeps training memory around ~1 GB so the entire pipeline stays accessible on consumer GPUs and local setups.",
      tradeoff:
        "Limits coreference memory beyond ~100 words—documented in docs/observations.md where character pronouns can drift over multi-paragraph stories.",
    },
  ],
  challengesAndSolutions: [
    {
      challenge: "Training instability and gradient spikes in early runs",
      rootCause:
        "Unbounded gradient norms on certain mini-batches caused sudden loss spikes when training from random initialization.",
      solution:
        "Added torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0) between loss.backward() and optimizer.step() alongside AdamW at 3e-4.",
    },
    {
      challenge: "Noisy web text slowing convergence in small-capacity models",
      rootCause:
        "With ~50M parameters, heterogeneous or poorly formatted corpora consume capacity on formatting artifacts rather than syntax.",
      solution:
        "Curated clean TinyStories + filtered WikiText splits, keeping the training corpus consistent (~30k documents) so loss converges smoothly from ~5.0 toward ~1.0.",
    },
  ],
  screenshots: [],
};
