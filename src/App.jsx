import Header from './components/Header.jsx'
import Invitation from './components/Invitation.jsx'
import WeddingDetails from './components/WeddingDetails.jsx'
import Events from './components/Events.jsx'
import FamilyDetails from './components/FamilyDetails.jsx'
import Location from './components/Location.jsx'
import RSVP from './components/RSVP.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Invitation />
        <WeddingDetails />
        <Events />
        <FamilyDetails />
        <Location />
        <RSVP />
      </main>
      <Footer />
    </>
  )
}
