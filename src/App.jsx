import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

function App() {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '',
      color: 'blue',
      tag: 'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '',
      color: 'brown',
      tag: 'Underserved'
    },
    {
      img: 'https://images.unsplash.com/photo-1762341124796-530c0085f7d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '',
      color: 'pink',
      tag: 'Underbanked'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661455889538-5a67360cdb11?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '',
      color: 'seagreen',
      tag: 'Emerging'
    }
  ]

  return (
      <div>
        <Section1 users={users}/>
        <Section2 />
      </div>
  )
}

export default App
