import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './QuillEditor.css';
import ImageResize fr  // URL'leri otomatik olarak bağlantıya çevirme
  const autoConvertUrls = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
    });
  };

  // İçerik değişikliği işleyicisi
  const handleChange = (content, delta, source, editor) => {
    // URL'leri otomatik olarak bağlantıya çevir
    const processedContent = autoConvertUrls(content);
    
    // Schema.org markup ekle
    const enhancedContent = processedContent.replace(
      /<h([1-6])>(.*?)<\/h\1>/g,
      (match, level, text) => {
        return `<h${level} itemprop="headline">${text}</h${level}>`;
      }
    );
    
    // Değişiklikleri ilet
    onChange(enhancedContent);
  };

  return (
    <div className={`quill-editor ${dir === 'rtl' ? 'rtl' : 'ltr'}`} itemScope itemType="http://schema.org/Article">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={handleChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        bounds=".quill-editor"
        readOnly={readOnly}
      />
    </div>
  );e-resize-module';

// Quill editörüne resim boyutlandırma modülünü ekle
ReactQuill.Quill.register('modules/imageResize', ImageResize);

const RichTextEditor = ({
  value,
  onChange,
  readOnly = false,
  placeholder = "Metninizi buraya yazın...",
  dir = "ltr",
}) => {
  const [imageCount, setImageCount] = useState(0);
  // Modül konfigürasyonu
  const modules = {
    toolbar: {
      container: [
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        [{ 'font': [] }],
        [{ 'size': ['small', false, 'large', 'huge'] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'align': ['', 'center', 'right', 'justify'] }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],
        ['link', 'image', 'video'],
        ['clean']
      ],
      handlers: {
        image: imageHandler
      }
    },
    imageResize: {
      parchment: ReactQuill.Quill.import('parchment'),
      modules: ['Resize', 'DisplaySize'],
      displaySize: true
    },
    clipboard: {
      matchVisual: false
    },
    keyboard: {
      bindings: {
        tab: false
      }
    }
  };

  // Desteklenen formatlar
  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'align',
    'list', 'bullet', 'indent',
    'link', 'image', 'video',
    'clean'
  ];

  // URL'leri otomatik olarak bağlantıya çevirme
  const autoConvertUrls = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
    });
  };

  // İçerik değişikliği işleyicisi
  const handleChange = (content, delta, source, editor) => {
    // URL'leri otomatik olarak bağlantıya çevir
    const processedContent = autoConvertUrls(content);
    
    // Schema.org markup ekle
    const enhancedContent = processedContent.replace(
      /<h([1-6])>(.*?)<\/h\1>/g,
      (match, level, text) => {
        return `<h${level} itemprop="headline">${text}</h${level}>`;
      }
    );
    
    // Değişiklikleri ilet
    onChange(enhancedContent);
  };

  // Resim yükleme işleyicisi
  function imageHandler() {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (file) {
        try {
          // Resim boyutunu kontrol et
          const img = new Image();
          img.src = URL.createObjectURL(file);
          
          img.onload = () => {
            const maxWidth = 1200; // Maksimum genişlik
            const maxHeight = 800; // Maksimum yükseklik
            
            let width = img.width;
            let height = img.height;
            
            // Resmi yeniden boyutlandır
            if (width > maxWidth) {
              height = Math.round(height * (maxWidth / width));
              width = maxWidth;
            }
            if (height > maxHeight) {
              width = Math.round(width * (maxHeight / height));
              height = maxHeight;
            }
            
            // Resmi optimize et
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = width;
            canvas.height = height;
            ctx.drawImage(img, 0, 0, width, height);
            
            // WebP formatına dönüştür
            canvas.toBlob(
              async (blob) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                  const quill = this.quill;
                  const range = quill.getSelection(true);
                  
                  // Alt metin için prompt göster
                  const altText = prompt('Resim için alt metin giriniz (SEO için önemli):', '');
                  
                  // Resmi alt metin ile ekle
                  quill.insertEmbed(range.index, 'image', e.target.result);
                  
                  // Alt metni ve diğer SEO özelliklerini ayarla
                  const [leaf] = quill.getLeaf(range.index);
                  if (leaf && leaf.domNode) {
                    leaf.domNode.alt = altText || '';
                    leaf.domNode.loading = 'lazy';
                    leaf.domNode.title = altText || '';
                    
                    // Schema.org markup ekle
                    leaf.domNode.setAttribute('itemprop', 'image');
                    leaf.domNode.setAttribute('itemscope', '');
                    leaf.domNode.setAttribute('itemtype', 'http://schema.org/ImageObject');
                    
                    const meta = document.createElement('meta');
                    meta.setAttribute('itemprop', 'name');
                    meta.content = altText || '';
                    leaf.domNode.parentNode.insertBefore(meta, leaf.domNode);
                  }
                  
                  // İmleç konumunu güncelle
                  quill.setSelection(range.index + 1);
                };
                reader.readAsDataURL(blob);
              },
              'image/webp',
              0.8 // Kalite (0-1 arası)
            );
          };
        } catch (error) {
          console.error('Resim yüklenirken hata oluştu:', error);
        }
      }
    };
  }

  return (
    <div className={`quill-editor ${dir === 'rtl' ? 'rtl' : 'ltr'}`} itemScope itemType="http://schema.org/Article">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={handleChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        bounds=".quill-editor"
        readOnly={readOnly}
      />
    </div>
  );
};

export default RichTextEditor;
      />
    </div>
  );
}

export default RichTextEditor;
