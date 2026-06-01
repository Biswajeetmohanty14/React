import Navbar from './components/Section1/Navbar.jsx'
import Section1 from './components/Section1/Section1.jsx'
import Section2 from './components/Section2/Section2.jsx'

const App = () => {

  const users = [
    {
      img: 'https://media.licdn.com/dms/image/v2/D5603AQEYsIU0KphAyg/profile-displayphoto-crop_800_800/B56ZiDU8kkHkAI-/0/1754549964037?e=1781740800&v=beta&t=GA3wmaR2NV6BKMvSd5xgHgPO6wFAgSnz5_MbQeySvQw',
      intro: '',
      color:'green',
      tag: 'Chairman'
    },
    {
      img: 'https://media.licdn.com/dms/image/v2/D5603AQHAP4gynqQkgQ/profile-displayphoto-crop_800_800/B56Z4vY8fuGoAI-/0/1778911531392?e=1781740800&v=beta&t=-C1d3EbZSj7xBJSrHWI7tI3PkCNikmY28uAgXplzxWg',
      color:'royalblue',
      intro: '',
      tag: 'CTO'
    },
    {
      img: 'https://media.licdn.com/dms/image/v2/D5603AQG6o_Wcmf2ASg/profile-displayphoto-shrink_800_800/B56ZRWdpvQH0Ac-/0/1736617402928?e=1781740800&v=beta&t=QC3v7jry9dy39qm5pSEU0G57QnC8ccwtc1Pt3cKAtso',
      color:'purple',
      intro: '',
      tag: 'Vice-President '
    },
    {
      img: 'https://media.licdn.com/dms/image/v2/D5603AQH1P3q7h98SNw/profile-displayphoto-crop_800_800/B56Z43Q1wJGgAI-/0/1779043624172?e=1781740800&v=beta&t=FHcc2zd-lpvKji8lMuFltYsqQin21dd-G0ydD0Tc-Ws',
      color:'orange',
      intro: '',
      tag: 'Operation Head'
    },
    {
      img:'https://media.licdn.com/dms/image/v2/D5603AQFLFCYAuULh2Q/profile-displayphoto-crop_800_800/B56Z1DprUxK0AI-/0/1774956496214?e=1781740800&v=beta&t=4gKhUbNCt6qt7QCGuJLBfZ44j3wvR1BY92fddrXXv34',
      intro:'',
      color:'black',
      tag:'CMO'
    },
    {
      img:"https://media.licdn.com/dms/image/v2/D5603AQEYO0i5ILt--A/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1701048744153?e=1781740800&v=beta&t=ho6q7529uCXQKfCK1vzx5kZ6RxUyrchEGJdXiPKFiaU",
      intro:'',
      color:'maroon',
      tag:'COO'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App