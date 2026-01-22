
import './App.css'
import { FeedbackComponent } from './assets/components/FeedbackComponent'
import { FooterComponent } from './assets/components/FooterComponent'
import { NavbarComponent } from './assets/components/NavbarComponent'
import { ProductComponent } from './assets/components/ProductComponent'

function App() {
 

  return (
    <>
      <div>
        
        <NavbarComponent/>
       
        
      </div>
      <main>
        <ProductComponent/>
        <FeedbackComponent/>
      </main>

      <FooterComponent/>
      
    </>
  )
}

export default App
