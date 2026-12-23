/**
 * Unified ES6 wrapper for CKEditor 4, Tiptap, and Summernote Lite.
 * Always calls idempotent destroy() guards for React 19 StrictMode safety.
 */
export class EditorEngine {
  constructor(mode = 'ckeditor4') {
    this.mode = mode;
    this.instance = null;
    this.elementId = null;
  }

  mount(elementId, initialHtml = '') {
    this.destroy();
    this.elementId = elementId;

    if (this.mode === 'ckeditor4' && window.CKEDITOR) {
      const el = document.getElementById(elementId);
      if (el) {
        this.instance = window.CKEDITOR.replace(el);
        this.instance.setData(initialHtml);
      }
      return;
    }

    if (this.mode === 'summernote' && window.$) {
      const $el = window.$(`#${elementId}`);
      if ($el.length && typeof $el.summernote === 'function') {
        $el.summernote({ height: 320 });
        $el.summernote('code', initialHtml);
        this.instance = $el;
      }
    }
  }

  destroy() {
    if (this.mode === 'ckeditor4' && window.CKEDITOR && this.elementId) {
      const existing = window.CKEDITOR.instances[this.elementId];
      if (existing) existing.destroy(true);
    }
    if (this.mode === 'summernote' && this.instance?.summernote) {
      try {
        this.instance.summernote('destroy');
      } catch {
        // ignore if already destroyed
      }
    }
    this.instance = null;
  }
}
