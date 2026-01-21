import Link from 'next/link';

import { MdAdd } from "react-icons/md";
import styles from './Header.module.css';

export default function Header({ name, onNewPost }) {
  return (
    <header className="pt-20 pb-12">
      <div className="w-12 h-12 rounded-full block mx-auto mb-4 bg-gradient-conic from-gradient-3 to-gradient-4" />
      <p className="text-2xl dark:text-white text-center">
        <Link href="/" legacyBehavior>
          <a>{name}</a>
        </Link>
      </p>
      <button className={styles.Addbutton} onClick={onNewPost}>
        <MdAdd /> New Post
      </button>
    </header>
  );
}
