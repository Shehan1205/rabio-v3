import { ArrowLeft } from 'lucide-react'
import TeamLanyards from '../components/TeamLanyards'
import ContactOptions from '../components/ContactOptions'

export default function AboutPage({ reduced }: { reduced: boolean }) {
  return <>
    <section className="about-page-intro page-width" id="about-page" aria-labelledby="about-title" tabIndex={-1}>
      <a href="/" className="return-link"><ArrowLeft size={16} aria-hidden="true" />Back to home</a><h2 className="page-kicker technical">ABOUT RABIO</h2>
      <div className="about-intro-grid"><h1 id="about-title">Small team.<br /><em className="serif">Thoughtful software.</em></h1><div><p>We’re a team of full stack engineers based in Matale, Sri Lanka, building websites, mobile apps, and business software around practical needs.</p><p>From the first conversation to launch and handover, we focus on clear communication, thoughtful design, and maintainable development.</p><ContactOptions subject="working with the Rabio team" /></div></div>
    </section>
    <section className="team-section light-panel" aria-labelledby="team-title"><div className="page-width"><h3 className="page-kicker technical">PEOPLE BEHIND THE WORK</h3><h2 id="team-title">Meet<em className="serif"> RABIO</em> Team... </h2><TeamLanyards reduced={reduced} /></div></section>
    <section className="about-principles page-width" aria-labelledby="principles-title"><p className="technical" id="principles-title">HOW WE WORK TOGETHER</p><div><article><span className="technical">01</span><h3>Start with understanding.</h3><p>Your goals shape the solution. We begin with the practical needs of your business.</p></article><article><span className="technical">02</span><h3>Keep the conversation open.</h3><p>Clear scope, shared progress, and room for useful feedback throughout the project.</p></article><article><span className="technical">03</span><h3>Build with the future in mind.</h3><p>Considered interfaces and maintainable code make the next step easier to take.</p></article></div></section>
  </>
}
