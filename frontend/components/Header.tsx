import Image from 'next/image'
import Link from 'next/link'
import styles from './Header.module.scss'

export default function Header() {
  return (
    <header className={`${styles.header} container`}>
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-item is-size-3">
            <Link href="/">
              <Image src={'/images/logo.svg'} width="175" height="28" alt="RSS愛好会" />
            </Link>
          </div>
          <div className={`navbar-burger ${styles.button}`}>
            <Link href={'/support'} className="button is-rounded is-primary">
              <i className="icon-donate" aria-hidden="true" />
              &nbsp;支援
            </Link>
          </div>
        </div>
        <div className="navbar-menu">
          <div className="navbar-start">
            <div className="navbar-item">
              <Link href={'/about'}>サービス案内</Link>
            </div>
            <div className="navbar-item">
              <Link href={'/inquiry'}>お問い合わせ</Link>
            </div>
          </div>
          <div className="navbar-end">
            <div className="navbar-item">
              <Link href={'/support'} className="button is-rounded is-primary">
                <i className="icon-donate" aria-hidden="true" />
                &nbsp;支援
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
