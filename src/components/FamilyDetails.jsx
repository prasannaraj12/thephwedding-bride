import { wedding } from '../data/wedding.js'
import { SectionTitle, Value } from './Ornaments.jsx'

function FamilyCard({ family }) {
  if (!family) return null
  return (
    <article className="family-card">
      <p className="label">{family.label}</p>
      <h3>{family.person}</h3>
      <p className="relation">{family.relation}</p>
      {family.parents.map((p) => (
        <p key={p} className="family-name"><Value>{p}</Value></p>
      ))}
      {family.siblings?.length > 0 && (
        <>
          <p className="relation">{family.siblingRelation}</p>
          {family.siblings.map((s) => (
            <p key={s} className="family-name"><Value>{s}</Value></p>
          ))}
        </>
      )}
      {family.place && <p className="family-place"><Value>{family.place}</Value></p>}
    </article>
  )
}

export default function FamilyDetails() {
  return (
    <section id="family" className="section section-alt">
      <div className="container">
        <SectionTitle eyebrow="With Love" title="Our Families" />
        <p className="section-intro">
          Our family is delighted to welcome {wedding.bride.name} and her family as we come
          together in this joyous union.
        </p>
        <div className="family-grid">
          <FamilyCard family={wedding.groomFamily} />
          <FamilyCard family={wedding.brideFamily} />
        </div>
      </div>
    </section>
  )
}
