import { useState } from 'react'
import PlateCard from './components/PlateCard.jsx'
import SearchBar from './components/SearchBar.jsx'

function App() {
  const [searchQuery, setSearchQuery] = useState('')

  const plates = [
    {
      name: 'Poulet Grille',
      price: 12.5,
      description: 'Poulet grille avec legumes de saison.',
      is_available: true,
    },
    {
      name: 'Pates Carbonara',
      price: 10,
      description: 'Pates cremeuses avec lardons et parmesan.',
      is_available: true,
    },
    {
      name: 'Salade Cesar',
      price: 9,
      description: 'Salade verte, poulet, croutons et sauce cesar.',
      is_available: false,
    },
    {
      name: 'Saumon Grille',
      price: 14.5,
      description: 'Saumon frais grille avec sauce citron et riz.',
      is_available: true,
    },
    {
      name: 'Coq au Vin',
      price: 13,
      description: 'Coq braise dans un vin rouge avec champignons et oignons.',
      is_available: true,
    },
  ]

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <section className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-center text-4xl font-bold tracking-tight text-slate-900">
          Nos Plats
        </h1>
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        {plates
          .filter((plate) =>
            plate.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .length === 0 && (
            <p className="mt-6 text-center text-slate-600">
              Aucun plat ne correspond à votre recherche.
            </p>
          )}
        {plates
          .filter((plate) =>
            plate.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((plate) => (
          <PlateCard
            key={plate.name}
            name={plate.name}
            price={plate.price}
            description={plate.description}
            is_available={plate.is_available}
          />
        ))}
      </section>
    </main>
  )
}

export default App
