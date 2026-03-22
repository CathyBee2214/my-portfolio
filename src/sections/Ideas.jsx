import useScrollReveal from '../hooks/useScrollReveal'
import IdeaDemo1 from '../demos/IdeaDemo1'
import IdeaDemo2 from '../demos/IdeaDemo2'
import IdeaDemo3 from '../demos/IdeaDemo3'
import './Ideas.css'

const IDEAS = [
  {
    id: 1,
    number: '01',
    tag: 'Consumer · Mobile',
    title: 'Your First Product Idea',
    problem: 'Replace: Describe the user problem you are obsessing over. Who has this pain? How did you discover it? Why does it matter to solve it now?',
    thinking: 'Replace: Walk through your reasoning. What did you learn? What assumptions did you challenge? What is the insight that led to your approach?',
    Demo: IdeaDemo1,
  },
  {
    id: 2,
    number: '02',
    tag: 'B2B · Productivity',
    title: 'Your Second Product Idea',
    problem: 'Replace: The user problem for idea two. Be specific about who is affected.',
    thinking: 'Replace: Your thinking process for idea two.',
    Demo: IdeaDemo2,
  },
  {
    id: 3,
    number: '03',
    tag: 'Platform · Data',
    title: 'Your Third Product Idea',
    problem: 'Replace: The user problem for idea three.',
    thinking: 'Replace: Your thinking process for idea three.',
    Demo: IdeaDemo3,
  },
]

export default function Ideas() {
  const headerRef = useScrollReveal()

  return (
    <section id="ideas" aria-label="ideas">
      <div className="section-container ideas">
        <div className="ideas__header reveal" ref={headerRef}>
          <p className="ideas__label">Ideas</p>
          <h2 className="ideas__heading">Products I'd build.</h2>
        </div>

        <div className="ideas__list">
          {IDEAS.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      </div>
    </section>
  )
}

function IdeaCard({ idea }) {
  const ref = useScrollReveal()
  const { Demo } = idea

  return (
    <div className="idea reveal" ref={ref}>
      <div className="idea__content">
        <p className="idea__number" aria-hidden="true">{idea.number}</p>
        <p className="idea__tag">{idea.tag}</p>
        <h3 className="idea__title">{idea.title}</h3>
        <p className="idea__problem">{idea.problem}</p>
        <div className="idea__thinking">
          <p className="idea__thinking-label">My thinking</p>
          <p>{idea.thinking}</p>
        </div>
      </div>
      <div className="idea__demo-wrapper">
        <Demo />
      </div>
    </div>
  )
}
