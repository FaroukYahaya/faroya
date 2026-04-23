---
title: Neural networks from scratch — the one-page intuition
date: 2026-04-20
excerpt: A visual, hands-on walk through what a neural network actually does. One small Python script, one plot, zero libraries beyond NumPy.
tags: [tutorial, neural-networks, deep-learning, python]
---

There is a lot of machinery in a modern deep-learning stack — optimizers, schedulers, regularizers, automatic differentiation, GPU kernels. If you are starting out, it is easy to feel like you need to understand all of that at once. You don't. The core idea of a neural network is small and worth holding in your head directly. Everything else is plumbing.

This post builds that mental model in four steps, then shows the entire thing running as a ~50-line NumPy script that learns a non-linear classifier and produces the plot below.

## 1. A neuron is a weighted sum followed by a squash

Take any input vector $\mathbf{x} = (x_1, x_2, \ldots, x_n)$. A single artificial neuron computes:

$$
y = \sigma\left(w_1 x_1 + w_2 x_2 + \ldots + w_n x_n + b\right).
$$

Three pieces to notice:

- **Weights** $w_1, \ldots, w_n$. One per input. These are the numbers the network will learn.
- **Bias** $b$. A constant added to the sum so the neuron can shift its threshold.
- **Activation** $\sigma$. A fixed nonlinear function applied at the end — sigmoid, ReLU, tanh, whatever. The nonlinearity is what lets neurons combine to produce curved decision boundaries. Without it, any stack of neurons collapses back into a single linear function.

That's the whole neuron. A weighted sum, a bias, a squash.

## 2. A network is just neurons stacked into layers

One neuron can learn a single straight-line boundary. Not enough for most real problems. So we stack them:

- **Layer 1** ("hidden"): $h$ neurons, each reading the same raw input $\mathbf{x}$ and each producing one number.
- **Layer 2** ("output"): one or more neurons that read the outputs of layer 1 and produce the final prediction.

The outputs of layer $\ell$ become the inputs of layer $\ell+1$. The whole thing is one nested function: input goes in, output comes out, nothing in between holds state. This is called the **forward pass**.

## 3. Learning = adjusting weights to make the loss smaller

We compare the network's prediction to the correct answer with a **loss function**. For two classes the simplest option is mean squared error,

$$
L = \frac{1}{N}\sum_{i=1}^N (\hat{y}_i - y_i)^2.
$$

The loss is a number that says *how wrong we are*. Learning is nothing more than turning the knobs (the weights) to make that number smaller.

The standard algorithm is **gradient descent**: for each weight, compute $\partial L / \partial w$ — a signed number telling us "if I nudge this weight up by a tiny amount, will the loss go up or down?" — and then take a small step in the opposite direction:

$$
w \leftarrow w - \eta\, \frac{\partial L}{\partial w}.
$$

The learning rate $\eta$ controls step size. Repeat. Stop when the loss is small enough.

The one subtle piece is that the weights in the first layer affect the loss only *indirectly*, through all the later layers. Computing those indirect derivatives efficiently is called **backpropagation** — and it is just the chain rule from calculus applied systematically, layer by layer, starting from the output and working backwards. No magic.

## 4. The whole thing, in NumPy

Let's train a 2-input → 8-hidden → 1-output network to classify points as *inside* or *outside* a disk in 2D. Pure NumPy, no frameworks, 50 lines.

```python
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(0)

# Data: 240 points; label = 1 if inside a disk of radius √1.4, else 0
N = 240
X = np.random.randn(N, 2) * 1.4
y = (X[:, 0]**2 + X[:, 1]**2 < 1.4).astype(float).reshape(-1, 1)

def sigmoid(z):     return 1.0 / (1.0 + np.exp(-z))
def sigmoid_d(z):   s = sigmoid(z); return s * (1 - s)

# 2 → 8 → 1  network, small random init
W1 = np.random.randn(2, 8) * 0.5;  b1 = np.zeros((1, 8))
W2 = np.random.randn(8, 1) * 0.5;  b2 = np.zeros((1, 1))

lr = 0.1
losses = []
for epoch in range(5000):
    # --- forward pass ---
    z1 = X @ W1 + b1;    a1 = sigmoid(z1)       # hidden layer
    z2 = a1 @ W2 + b2;   a2 = sigmoid(z2)       # output layer
    loss = np.mean((a2 - y) ** 2)
    losses.append(loss)

    # --- backward pass (chain rule, layer by layer) ---
    dz2 = 2 * (a2 - y) * sigmoid_d(z2)
    dW2 = a1.T @ dz2;    db2 = dz2.sum(0, keepdims=True)
    dz1 = (dz2 @ W2.T) * sigmoid_d(z1)
    dW1 = X.T  @ dz1;    db1 = dz1.sum(0, keepdims=True)

    # --- gradient descent step ---
    W2 -= lr * dW2;  b2 -= lr * db2
    W1 -= lr * dW1;  b1 -= lr * db1
```

That's it. Roughly 30 lines of actual work, 10 lines of setup and plotting. Run it; the loss drops from around 0.25 to below 0.001 in a few thousand steps, and the network learns a smooth, circular decision boundary that clearly separates the two classes:

![Training loss curve on the left, and learned decision boundary on the right — red points inside the disk, blue points outside, with the contour showing the network's learned probability.](/blog/nn-basics.png)

Notice two things in the figure:

1. **The loss is not monotone.** It wobbles on the way down — that's normal with full-batch gradient descent on a non-convex objective. What matters is the trend.
2. **The decision boundary is curved.** A single neuron can only produce a straight line. Eight hidden neurons, linearly combined in the output layer, produce the smooth curve you see. This is the nonlinearity earning its keep.

## What's missing from this story

Everything I skipped is important and none of it changes the core idea:

- **Mini-batches** — in practice you compute gradients on small samples of the data, not the whole set. Faster, noisier, usually better.
- **Better activations** — sigmoid is pedagogically nice but has vanishing-gradient problems. Real networks use ReLU or variants.
- **Better optimizers** — Adam, SGD with momentum, etc. — adjust the step size adaptively.
- **Regularization** — weight decay, dropout, early stopping. Without them the network can memorize training data.
- **Automatic differentiation** — PyTorch and JAX do the backward pass for you. You write the forward pass and the gradients appear.
- **More layers** — "deep" learning is this same recipe with dozens to hundreds of layers. Plus architectural tricks to keep gradients flowing.

All of those are refinements on the four-step story above. If you hold that story firmly in mind — *weighted sum with a squash, stack into layers, measure loss, nudge weights with gradients* — you will have a much easier time reading the rest of the field.
