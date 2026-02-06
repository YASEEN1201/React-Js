import React from 'react'
import Card from './components/card'

const App = () => {
  const jobs = [
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.cNeYAc07tzn2GNqZkAMgUQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$120/hr",
    location: "Mount View, USA"
  },
  {
    brandLogo: "https://logoeps.com/wp-content/uploads/2025/02/amazon_icon_logo-logo_brandlogos.net_fgndw.png",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$130/hr",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.N6q1UQrBEZ2PVWg-HcjjyQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$110/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.DWWu-YkTL8AD_c2l2VNosgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/571/original/netflix-logo-on-transparent-background-free-vector.jpg",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "UI Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$125/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://thedesignlove.com/wp-content/uploads/2018/02/Case-Study-The-Microsoft-Logo-Evolution-5.jpg",
    companyName: "Microsoft",
    datePosted: "1 month ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$155/hr",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/022/424/230/original/tesla-logo-editorial-free-vector.jpg",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "Web Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$165/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.2oiBEbCOVsFhInNCvBXJ-wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "IBM",
    datePosted: "2 months ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$170/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgcdn.stablediffusionweb.com/2024/12/6/27649b42-b485-401d-809f-52e7f780a7a8.jpg",
    companyName: "Oracle",
    datePosted: "2 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$180/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.P4X0HeY0EysXNYB50xuNIAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Intel",
    datePosted: "1 week ago",
    post: " System Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$195/hr",
    location: "Santa Clara, USA"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.65OgnR2TgM68qELFogU0OQHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "UX Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay:"$220/hr",
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.zJWjjagBU3PcUjdAsX9v6wHaFG?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Salesforce",
    datePosted: "3 weeks ago",
    post: "CRM Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$420/hr",
    location: "gitFrancisco, USA"
  },
  {
    brandLogo: "https://cdn.iconscout.com/icon/free/png-512/uber-2752045-2284862.png",
    companyName: "Uber",
    datePosted: "8 days ago",
    post: "Mobile App Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay:"$320/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.oQpAHiciy4B2GvYnaY2Q8wHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Airbnb",
    datePosted: "2 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$320/hr",
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://cdn.pixabay.com/photo/2017/08/23/11/30/twitter-2672572_1280.jpg",
    companyName: "Twitter (X)",
    datePosted: "5 days ago",
    post: "Platform Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$420/hr",
    location: "New York, USA"
  }
];



  return (
    <div>
     <div className='parent'>
       {jobs.map(function(elem){
        return <Card company={elem.companyName} date={elem.datePosted} post={elem.post}
        tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} 
        logo={elem.brandLogo}/>
       })}
     </div>
    </div>
  )
}

export default App
