import Image from 'next/image'
import Link from 'next/link'
import styles from './Footer.module.scss'

export default function Footer() {
  return (
    <footer className="footer has-text-centered">
      <ul className={styles.buttons}>
        <li>
          <Link
            href={'https://x.com/intent/follow?screen_name=aikawame'}
            className={styles.x}
            target="blank"
            aria-label="フォロー"
          >
            <i className="icon-x" />
          </Link>
        </li>
        <li>
          <Link href={'/support'} className={styles.support} aria-label="支援">
            <i className="icon-donate" />
          </Link>
        </li>
      </ul>
      <div>
        <Link href="/">
          <Image src={'/images/logo.svg'} width="175" height="28" alt="RSS愛好会" />
        </Link>
      </div>
      <address className={styles.address}>
        &copy; 2014 <Link href="https://worklover.wor.jp/">Worklover</Link>
      </address>
      <ul className={styles.menu}>
        <li>
          <Link href={'/about'}>サービス案内</Link>
        </li>
        <li>
          <Link href={'/inquiry'}>お問い合わせ</Link>
        </li>
      </ul>
    </footer>
  )
}
