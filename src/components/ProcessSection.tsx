import {Code2, PenTool, Rocket, Search } from 'lucide-react'

const steps = [
  { title: 'Discover', copy: 'Understand goals, challenges and requirements.', icon: Search },
  { title: 'Design', copy: 'Create thoughtful and usable experiences.', icon: PenTool },
  { title: 'Develop', copy: 'Build, integrate and test reliable software.', icon: Code2 },
  { title: 'Deliver', copy: 'Refine, launch and support the final solution.', icon: Rocket },
]

export default function ProcessSection() {
  return <section className="process-section light-panel section-space" id="process" aria-labelledby="process-title" tabIndex={-1}>
    <div className="page-width">
      <div className="section-top technical" data-reveal></div>
      <div className="editorial-heading" data-reveal><h2 id="process-title">From idea to<br /><em className="serif">working software.</em></h2><div><p>We’re Rabio Software Solutions. A software engineering studio bringing thoughtful design and practical technology together.</p><p className="process-subcopy">A clear process. An open conversation.<br />Care for every detail along the way.</p></div></div>
      <ol className="process-steps">{steps.map((step, index) => {
        const Icon = step.icon
        return <li key={step.title} data-reveal>
          <div className="process-card" data-n={`0${index + 1}`}>
            <div className="process-step-top"><span className="technical">0{index + 1}</span></div>
            <span className="process-icon" aria-hidden="true"><Icon size={26} strokeWidth={1.5} /></span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </div>
        </li>
      })}</ol>
    </div>
  </section>
}