export const calculatorMarkup = `
  <section class="calculator" aria-label="Calculator">
    <p id="display" class="display" aria-live="polite">0</p>
    <div class="keys">
      <button type="button" class="key-muted" data-action="clear">C</button>
      <button type="button" class="key-muted" data-action="negate" aria-label="Negate">+/−</button>
      <button type="button" class="key-op" data-operation="divide" aria-label="Divide">÷</button>
      <button type="button" class="key-op" data-operation="multiply" aria-label="Multiply">×</button>
      <button type="button" data-digit="7">7</button>
      <button type="button" data-digit="8">8</button>
      <button type="button" data-digit="9">9</button>
      <button type="button" class="key-op" data-operation="subtract" aria-label="Subtract">−</button>
      <button type="button" data-digit="4">4</button>
      <button type="button" data-digit="5">5</button>
      <button type="button" data-digit="6">6</button>
      <button type="button" class="key-op" data-operation="add" aria-label="Add">+</button>
      <button type="button" data-digit="1">1</button>
      <button type="button" data-digit="2">2</button>
      <button type="button" data-digit="3">3</button>
      <button type="button" class="key-eq" data-action="equals" aria-label="Equals">=</button>
      <button type="button" class="key-zero" data-digit="0">0</button>
      <button type="button" data-action="decimal">.</button>
    </div>
  </section>
`;

export const aboutMarkup = `
  <article class="page page-about">
    <h1>About</h1>
    <p class="lede">A quiet calculator for add, subtract, multiply, and divide — on a phone, a medium screen, or a desk. Negative numbers are first-class: type <kbd>88 * -55</kbd> and it means what it says.</p>
    <p>Written by Anat Zimmerman.</p>
    <h2>Stack</h2>
    <ul>
      <li>TypeScript</li>
      <li>Vite</li>
      <li>Vitest with happy-dom</li>
    </ul>
    <h2>Tests</h2>
    <p>Vitest, run with <kbd>npm test</kbd>.</p>
    <ul>
      <li>Unit: the four operations (including negatives), divide-by-zero and overflow, the input engine, keyboard mapping, routes, and transcript rendering.</li>
      <li>Integration: keypad and keyboard flows such as <kbd>88 * -55</kbd>, clear, and the About/Transcript shell without a page reload.</li>
    </ul>
    <h2>AI</h2>
    <p>Built in Cursor with the Cursor Agent, using the Grok 4.6 model. Cloud Agents helped with environment setup and later implementation. The product decisions, copy, and direction are Anat Zimmerman’s.</p>
  </article>
`;
