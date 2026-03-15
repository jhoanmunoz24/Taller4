import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import { CustomerInfo } from './components/CustomerInfo'
import CompanyInfo from './components/CompanyInfo'
import PayTable from './components/PayTable'
import Aditional from './components/Aditional'
import PartyList from './components/PartyList'

function App() {
  const [parties, setParties] = useState([])

  const handleAddParty = (newParty) => {
    setParties([...parties, newParty])
  }

  const handleDeleteParty = (index) => {
    setParties(parties.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-16 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 max-w-7xl">
        <div className="flex flex-col xl:flex-row gap-8">
          
          <div className="w-full xl:w-5/12 flex flex-col gap-6">
            <CustomerInfo onAddParty={handleAddParty} />
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-800">Tarifas de Referencia</h2>
                <p className="text-sm text-slate-500 mt-1">Valores base utilizados para el cálculo automático por evento.</p>
              </div>
              <div className="space-y-6">
                <PayTable />
                <Aditional />
              </div>
            </div>
          </div>
          
          <div className="w-full xl:w-7/12 flex flex-col gap-8">
            <CompanyInfo parties={parties} />
            <PartyList parties={parties} onDeleteParty={handleDeleteParty} />
          </div>
          
        </div>
      </main>
    </div>
  )
}

export default App
