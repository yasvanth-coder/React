import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Card from './components/Card'
function App() {

  return (
    <>
      <Navbar/>
      <div className="Card">
        <Card title="Card 1" description="This is the first card." />
        <Card title="Card 2" description="This is the second card." />
        <Card title="Card 3" description="This is the third card." />
      </div>
      <Footer/>
    </>
  )
}

export default App