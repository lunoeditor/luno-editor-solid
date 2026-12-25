const picture = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 640 240">
    <rect width="640" height="240" fill="#1e1b4b"/>
    <circle cx="500" cy="70" r="42" fill="#fde68a"/>
    <circle cx="520" cy="58" r="38" fill="#1e1b4b"/>
    <path d="M0 240 180 100l110 90 90-60 260 110z" fill="#4f46e5"/>
    <path d="M0 240 110 170l90 45 130-55 170 80z" fill="#312e81"/>
  </svg>`,
)}`;

export const sample = `
<h1>Welcome to Luno Editor</h1>
<p>An <strong>open-source</strong> rich text editor under the <em>MIT</em> license. Type <code>/</code> on an empty line to insert a block, or <code>@</code> to mention <span class="luno-mention" data-mention-id="maya">@Maya</span>.</p>
<h2>Formatting</h2>
<p><u>Underline</u>, <s>strikethrough</s>, H<sub>2</sub>O, x<sup>2</sup>, <span style="color: #e53935">text color</span>, <mark style="background-color: #fff59d">highlight</mark> and <a href="https://prosemirror.net">links</a>.</p>
<blockquote><p>Markdown shortcuts work as you type: “# ”, “- ”, “1. ”, “[ ] ”, “&gt; ” and “**bold**”.</p></blockquote>
<ul class="luno-todo-list">
  <li class="luno-todo-item" data-checked="true"><div><p>Write the first draft</p></div></li>
  <li class="luno-todo-item" data-checked="false"><div><p>Review it with the team</p></div></li>
</ul>
<figure class="luno-image luno-image-center" style="width: 80%"><img src="${picture}" alt="Moon over the mountains"><figcaption>Click an image to align or resize it</figcaption></figure>
<h2>Tables</h2>
<table><tbody>
  <tr><th><p>Package</p></th><th><p>Purpose</p></th></tr>
  <tr><td><p>luno-editor</p></td><td><p>The editor</p></td></tr>
  <tr><td><p>luno-editor-theme</p></td><td><p>Ten themes</p></td></tr>
  <tr><td><p>luno-editor-solid</p></td><td><p>Solid 2 bindings</p></td></tr>
</tbody></table>
<pre data-language="ts"><code class="language-ts">const editor = new LunoEditor('#editor', { placeholder: 'Write something…' });</code></pre>
`;

export const people = [
  { id: 'maya', label: 'Maya' },
  { id: 'noah', label: 'Noah' },
  { id: 'liam', label: 'Liam' },
  { id: 'olivia', label: 'Olivia' },
];
