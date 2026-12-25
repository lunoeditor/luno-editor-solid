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
<h1>Chào mừng đến với Luno Editor</h1>
<p>Trình soạn thảo <strong>mã nguồn mở</strong>, giấy phép <em>MIT</em>. Gõ <code>/</code> ở đầu dòng để chèn khối, hoặc <code>@</code> để nhắc tên <span class="luno-mention" data-mention-id="binh">@Bình</span>.</p>
<h2>Định dạng</h2>
<p><u>Gạch chân</u>, <s>gạch ngang</s>, H<sub>2</sub>O, x<sup>2</sup>, <span style="color: #e53935">chữ màu</span>, <mark style="background-color: #fff59d">tô nền</mark> và <a href="https://prosemirror.net">liên kết</a>.</p>
<blockquote><p>Gõ tắt như Markdown: “# ”, “- ”, “1. ”, “[ ] ”, “&gt; ”, “**đậm**”.</p></blockquote>
<ul class="luno-todo-list">
  <li class="luno-todo-item" data-checked="true"><div><p>Soạn thảo cơ bản</p></div></li>
  <li class="luno-todo-item" data-checked="false"><div><p>Cộng tác thời gian thực</p></div></li>
</ul>
<figure class="luno-image luno-image-center" style="width: 80%"><img src="${picture}" alt="Trăng trên núi"><figcaption>Bấm vào ảnh để căn lề và đổi kích thước</figcaption></figure>
<h2>Bảng</h2>
<table><tbody>
  <tr><th><p>Gói</p></th><th><p>Vai trò</p></th></tr>
  <tr><td><p>luno-editor</p></td><td><p>Lõi soạn thảo</p></td></tr>
  <tr><td><p>luno-editor-theme</p></td><td><p>10 giao diện</p></td></tr>
  <tr><td><p>luno-editor-solid</p></td><td><p>Binding cho Solid 2</p></td></tr>
</tbody></table>
<pre data-language="ts"><code class="language-ts">const editor = new LunoEditor('#editor', { language: 'vi' });</code></pre>
`;

export const people = [
  { id: 'an', label: 'An' },
  { id: 'binh', label: 'Bình' },
  { id: 'chi', label: 'Chi' },
  { id: 'dung', label: 'Dũng' },
];
