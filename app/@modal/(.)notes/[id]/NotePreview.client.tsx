import css from '@/components/NoteDetails/NoteDetails.module.css';
import Modal from '@/components/Modal/Modal';
import { Note } from '@/types/note';

interface NotePreviewProps {
  note: Note;
}

const NotePreview = async ({ note }: NotePreviewProps) => {
  return (
    <Modal>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2 className={css.header}>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>{note.createdAt}</p>
        </div>
      </div>
    </Modal>
  );
};

export default NotePreview;
