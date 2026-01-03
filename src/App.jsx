import { useState } from 'react'
import './index.css'

function App() {
  // 1. STATE: Tüm notlarımızın listesi
  const [notes, setNotes] = useState([]);
  
  // 2. STATE: O an textarea'ya yazılan yazı
  const [text, setText] = useState('');
  
  // 3. STATE: Seçilen renk (Varsayılan sarı olsun)
  const [color, setColor] = useState('#f1c40f');
  
  // 4. STATE: Arama kutusuna yazılan metin
  const [search, setSearch] = useState('');

  // NOT EKLEME FONKSİYONU
  const addNote = () => {
    if (text.trim() === '') return; // Boşsa ekleme yapma

    const newNote = {
      id: Date.now(), // Benzersiz ID
      text: text,
      color: color
    };

    setNotes([...notes, newNote]); // Eski notlara yenisini ekle
    setText(''); // Yazı kutusunu temizle
  };

  // FİLTRELEME MANTIĞI (Arama yapınca listeyi daraltır)
  const filteredNotes = notes.filter(note => 
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      
      {/* BAŞLIK VE ARAMA KISMI */}
      <div className="header">
        <h1>Patika Notes App</h1>
        <input 
          type="text" 
          placeholder="Notlarını ara..." 
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* NOT EKLEME ALANI */}
      <div className="input-area">
        <textarea 
          placeholder="Notunu buraya yaz..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <div className="controls">
          {/* Renk Seçimi Butonları */}
          <div className="color-picker">
            <div 
              className={`color-btn ${color === '#f1c40f' ? 'selected' : ''}`} 
              style={{backgroundColor: '#f1c40f'}} 
              onClick={() => setColor('#f1c40f')}></div>
            <div 
              className={`color-btn ${color === '#e74c3c' ? 'selected' : ''}`} 
              style={{backgroundColor: '#e74c3c'}} 
              onClick={() => setColor('#e74c3c')}></div>
            <div 
              className={`color-btn ${color === '#3498db' ? 'selected' : ''}`} 
              style={{backgroundColor: '#3498db'}} 
              onClick={() => setColor('#3498db')}></div>
            <div 
              className={`color-btn ${color === '#2ecc71' ? 'selected' : ''}`} 
              style={{backgroundColor: '#2ecc71'}} 
              onClick={() => setColor('#2ecc71')}></div>
            <div 
              className={`color-btn ${color === '#9b59b6' ? 'selected' : ''}`} 
              style={{backgroundColor: '#9b59b6'}} 
              onClick={() => setColor('#9b59b6')}></div>
          </div>

          <button className="add-btn" onClick={addNote}>EKLE</button>
        </div>
      </div>

      {/* NOTLARIN LİSTELENDİĞİ KISIM */}
      <div className="notes-grid">
        {filteredNotes.length > 0 ? (
          filteredNotes.map(note => (
            <div key={note.id} className="note-card" style={{backgroundColor: note.color}}>
              {note.text}
            </div>
          ))
        ) : (
          <p className="no-notes">Henüz bir not yok veya aramanızla eşleşmedi.</p>
        )}
      </div>

    </div>
  )
}

export default App