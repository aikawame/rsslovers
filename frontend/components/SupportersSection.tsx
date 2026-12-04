import config from '@/shared/config/supporters.yml'
import styles from './SupportersSection.module.scss'

export default function SupportersSection() {
  return (
    <section className={`section container ${styles.supporters}`}>
      <h2 className="title is-4">
        ご支援者様一覧<small>（敬称略）</small>
      </h2>
      {config.map((category) => (
        <section className="panel" key={category.id}>
          <h3 className={`${styles[category.id]} panel-heading is-size-5`}>{category.name}</h3>
          <ul className="columns is-mobile is-multiline is-centered mb-2">
            {category.members.map((member) => (
              <li className="column is-half-mobile is-one-third-tablet is-one-fifth-desktop" key={member}>
                {member}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}
