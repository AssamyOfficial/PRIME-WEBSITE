import Head from 'next/head'
import { useEffect, useState } from 'react'
import { readFile } from 'node:fs/promises'

export async function getServerSideProps() {
  try {
    const news = JSON.parse((await readFile('news.json', 'utf8')).replace(/^\uFEFF/, ''))
    if (!Array.isArray(news) || !news.every(item =>
      item && ['title','text','category'].every(key => typeof item[key] === 'string')
    )) throw Error('Проверь поля title, text и category')
    return { props: { news } }
  } catch (error) {
    console.error('Ошибка чтения news.json', error.message)
    return { props: { news: null } }
  }
}

export default function Home({ news }) {
  const [light, setLight] = useState(false)
  const [notice, setNotice] = useState('')
  function changeTheme(value) {
    const theme = value ? 'light' : 'dark'
    setLight(value)
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('primedev-theme', theme) } catch {}
  }
  useEffect(() => {
    document.documentElement.lang = 'ru'
    try { changeTheme(localStorage.getItem('primedev-theme') === 'light') } catch {}
  }, [])
  function showInfo(event) {
    setNotice('«' + event.currentTarget.textContent + '» пока в разработке.')
  }
  return <>
    <Head><title>PrimeDev · Новости</title>
      <meta name="theme-color" content={light ? '#f4f7fb' : '#080b12'} />
    </Head>

  <header className="site-header">
    <div className="header-left">
      <a className="brand" href="/" aria-label="PrimeDev — главная">
        <span className="brand-name">Prime<span>Dev</span></span>
      </a>
    </div>
    <nav className="main-nav" aria-label="Основная навигация">
      <button className="nav-link" type="button" aria-current="page" onClick={() => setNotice("")}>Главная</button>
      <button className="nav-link" type="button" onClick={showInfo}>Магазин</button>
      <button className="nav-link" type="button" onClick={showInfo}>Форум</button>
    </nav>
    <nav className="account-actions" aria-label="Аккаунт">
      <button className="button button-login" type="button" onClick={showInfo}>Войти</button>
      <button className="button button-register" type="button" onClick={showInfo}>Регистрация</button>
      <button className="theme-toggle" id="theme-toggle" type="button" role="switch" aria-checked={light} onClick={() => changeTheme(!light)} aria-label="Светлая тема" title="Переключить тему">
        <span className="theme-icon theme-icon-moon" aria-hidden="true">☾</span>
        <span className="theme-icon theme-icon-sun" aria-hidden="true">☀</span>
        <span className="theme-thumb" aria-hidden="true"></span>
      </button>
    </nav>
  </header>

  
    <main>
      <section className="news-section" aria-labelledby="news-title">
        {notice && <button className="notice" onClick={() => setNotice('')}>{notice} ×</button>}
        <div className="section-heading"><h1 id="news-title">Новости</h1></div>
        <div className="news-placeholder feed">
          {!news ? <p>Не удалось прочитать news.json. Подробности в окне сервера.</p>
            : !news.length ? <p>Публикаций пока нет.</p>
            : news.map(({category,title,text},i) =>
              <article key={i}>
                <small>{category}</small>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>)}
        </div>
      </section>
    </main>
  </>
}
