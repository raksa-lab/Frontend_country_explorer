import Navbar from "./components/Navbar"
import MainPage from "./components/MainPage"
import CountryList from "./components/CountryList"

export default function Home() {
  return (
    <div>
      <Navbar />
      
      <MainPage />
      
      <CountryList />
    </div>
  )
}
