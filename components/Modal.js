import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import styles from './Modal.module.css';

const supabase = createClient('https://qcpiwvuaufzbwjjlpbar.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjcGl3dnVhdWZ6YndqamxwYmFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMTA3MzAsImV4cCI6MjA4NDU4NjczMH0.myn_-F6Li38MlRowoUZKSSgnyYcWxkzhMOikgWH1sas')



export default function Modal({ isOpen, onClose }) {

    const [ title, setTitle ] = useState(''); 
    const [ description, setDescription ] = useState(''); 
    const [ body, setBody ] = useState(''); 

    
    async function Postar() {
        const { error } = await supabase
        .from('posts')
        .insert([{  
            title,
            description,
            body,
        }]);

        if (error) {
            console.error('Erro ao criar post:', error);
            alert('Erro ao criar post');
            return;
        }

        alert('Post criado com sucesso!');
        onClose()
    }

    return (
        <div className={`${styles.Container} ${isOpen ? styles.Open : ''}`}>
            <span className={styles.Title}>New post</span>
            <div className={styles.Fields}>
                <div>
                    <div>
                        <span>Título: </span>
                        <input placeholder='Titulo do post' value={title} onChange={(e) => setTitle(e.target.value)}/>
                    </div>
                    <div>
                        <span>Descrição: </span><input placeholder='Descrição do post'  value={description} onChange={(e) => setDescription(e.target.value)}/>
                    </div>
                </div>
                <div>
                    <span>Conteúdo: </span><textarea placeholder='Conteúdo do post'  value={body} onChange={(e) => setBody(e.target.value)}/>
                </div>
            </div>
            <div className={styles.Bg} />
            
            <div className={styles.Buttons}>
                <button onClick={onClose}>Cancelar</button>
                <button onClick={Postar}>Postar</button>
            </div>
        </div>
    );
}
