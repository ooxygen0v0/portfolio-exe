// 실제 컴포넌트의 3개 언어 렌더링을 검사합니다. 브라우저 시각/상호작용 검사를 대체하지 않습니다.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter, Routes, Route } from 'react-router'
import { createInstance } from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { createServer } from 'vite'
import { projects as featuredProjects } from '../src/data/projects.js'
import { futureProjects } from '../src/data/futureProjects.js'
import { skills as skillData } from '../src/data/skills.js'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { createPortfolioStore } = await server.ssrLoadModule('/src/store/store.js')
  const { default: About } = await server.ssrLoadModule('/src/pages/About.jsx')
  const { default: Projects } = await server.ssrLoadModule('/src/pages/Projects.jsx')
  const { default: ProjectDetail } = await server.ssrLoadModule('/src/pages/ProjectDetail.jsx')
  const { default: Home } = await server.ssrLoadModule('/src/pages/Home.jsx')
  const { default: Contact } = await server.ssrLoadModule('/src/pages/Contact.jsx')
  const { default: Skills } = await server.ssrLoadModule('/src/pages/Skills.jsx')
  for (const language of ['ko', 'en', 'ja']) {
    const base = JSON.parse(await readFile(new URL(`../src/locales/${language}.json`, import.meta.url), 'utf8'))
    const extra = JSON.parse(await readFile(new URL(`../src/locales/${language}-extra.json`, import.meta.url), 'utf8'))
    const i18n = createInstance()
    await i18n.use(initReactI18next).init({ lng: language, resources: { [language]: { translation: { ...base, ...extra } } }, interpolation: { escapeValue: false } })
    function render(Component, path, route) {
      const routes = React.createElement(Routes, null,
        React.createElement(Route, { path: route, element: React.createElement(Component) }))
      const router = React.createElement(MemoryRouter, { initialEntries: [path] }, routes)
      const localized = React.createElement(I18nextProvider, { i18n }, router)
      return renderToString(React.createElement(Provider, { store: createPortfolioStore() }, localized))
    }
    const about = render(About, '/about', '/about')
    for (const id of ['background', 'experience', 'learning', 'development', 'next-step']) {
      assert.ok(about.includes(`id="biography-${id}"`))
      assert.ok(about.includes(`aria-controls="biography-${id}"`))
    }
    assert.ok(about.includes('Systems / Web / Data'))
    assert.ok(about.includes('href="/projects/minios"') && about.includes('href="/projects/portfolio-exe"'))
    assert.equal((about.match(/<details/g) || []).length, 4)
    assert.ok(!about.includes('<aside') && !about.includes('overflow-y-auto'))
    assert.ok(about.includes('2020-05-18') && about.includes('2021-11-21'))
    assert.ok(about.includes('MOS 25B') && about.includes('SQLD') && about.includes('JLPT N2'))
    assert.ok(about.includes({ ko: '네트워크관리사 2급', en: 'Network Administrator Level 2', ja: 'ネットワーク管理士2級' }[language]))
    assert.ok(!/Lab03|Lab04|13\/13|16\/16/.test(about))
    const home = render(Home, '/', '/')
    assert.ok(home.includes('Hello World!'))
    assert.ok(home.includes(extra.ux.author) && home.includes(extra.ux.degree))
    assert.ok(!/miniOS|Lab03|Lab04|13\/13|16\/16/.test(home))
    const contact = render(Contact, '/contact', '/contact')
    assert.ok(contact.includes(extra.ux.copyEmail) && contact.includes('mailto:'))
    assert.ok(contact.includes(extra.contact.projectsDescription))
    assert.ok(!contact.includes('Campus Scheduler'))
    const skills = render(Skills, '/skills', '/skills')
    for (const id of featuredProjects.map(project => project.id)) assert.ok(skills.includes(`/projects/${id}`))
    const pythonUsage = skillData.find(skill => skill.name === 'Python').translations[language].usage
    assert.ok(skills.includes(pythonUsage))
    assert.ok(skills.includes('Campus Scheduler') && !skills.includes('/projects/campus-scheduler'))
    const projects = render(Projects, '/projects', '/projects')
    const illustratedProjects = [
      featuredProjects.find(item => item.id === 'nodebird'),
      futureProjects.find(item => item.id === 'hexaverse'),
    ]
    for (const item of illustratedProjects) {
      const { alt, caption } = item.translations[language].illustration
      assert.ok(projects.includes(`src="/${item.illustrationSrc}"`))
      assert.ok(projects.includes(`alt="${alt}"`) && projects.includes(caption))
      assert.ok((await readFile(new URL(`../public/${item.illustrationSrc}`, import.meta.url), 'utf8')).includes('viewBox="0 0 960 540"'))
    }
    assert.ok(!/Lab03|Lab04|13\/13|16\/16/.test(projects))
    assert.ok(!projects.includes('max-w-32 truncate'))
    for (const { id } of featuredProjects) assert.ok(projects.includes(`/projects/${id}`))
    for (const name of ['Campus Scheduler', 'OS Scheduling Visualizer', 'Software Competition / Hackathon']) assert.ok(!projects.includes(name))
    for (const name of ['HexaVerse', 'Python Data Analysis Project', 'IT Internship in Japan']) assert.ok(projects.includes(name))
    assert.ok(projects.includes(extra.projects.futureTitle.replaceAll('&', '&amp;')))
    for (const { id } of featuredProjects) {
      const detail = render(ProjectDetail, `/projects/${id}`, '/projects/:id')
      assert.ok(!detail.includes(extra.projects.notFound))
      if (id === 'portfolio-exe') {
        assert.ok(detail.includes('https://github.com/ooxygen0v0/portfolio-exe'))
        assert.ok(detail.includes('https://ooxygen0v0.github.io/portfolio-exe/'))
      }
      if (id === 'linux-kernel-analysis') assert.ok(detail.includes({ ko: '기술 분석·실험', en: 'Technical analysis and experiments', ja: '技術分析・実験' }[language]))
      if (id === 'nodebird') {
        assert.ok(detail.includes('NodeBird') && detail.includes('Chapter 9') && detail.includes('Chapter 12'))
        assert.ok(detail.includes('Socket.IO') && !detail.includes('href="https://github.com/'))
        const [nodebird] = illustratedProjects
        assert.ok(detail.includes(`src="/${nodebird.illustrationSrc}"`))
        assert.ok(detail.includes(nodebird.translations[language].illustration.caption))
      } else {
        assert.ok(!detail.includes('nodebird-chat.svg'))
      }
      const positions = ['goal', 'process', 'verification', 'learning'].map(stage => detail.indexOf(`id="project-${stage}"`))
      assert.ok(positions.every((position, i) => position >= 0 && (i === 0 || position > positions[i - 1])))
      if (id === 'minios') {
        const resultsPosition = detail.indexOf('13/13')
        assert.ok(resultsPosition > positions[2] && resultsPosition < positions[3])
        assert.ok(detail.includes('16/16') && detail.includes(extra.ux.testRecord))
      }
    }
    assert.ok(render(ProjectDetail, '/projects/missing', '/projects/:id').includes(extra.projects.notFound))
    console.log(`${language}: Home / About / Contact / Skills / Projects / 상세 ${featuredProjects.length}개 / 미존재 ID 렌더링 통과`)
  }
} finally {
  await server.close()
}
