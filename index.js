console.log("Hello Aayush") 
require('dotenv').config()
//import express form "express" various types to
const express = require('express')
//app contains all functionality of express


const githubData={
  "login": "Aysh0309",
  "id": 232195700,
  "node_id": "U_kgDODdcGdA",
  "avatar_url": "https://avatars.githubusercontent.com/u/232195700?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Aysh0309",
  "html_url": "https://github.com/Aysh0309",
  "followers_url": "https://api.github.com/users/Aysh0309/followers",
  "following_url": "https://api.github.com/users/Aysh0309/following{/other_user}",
  "gists_url": "https://api.github.com/users/Aysh0309/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Aysh0309/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Aysh0309/subscriptions",
  "organizations_url": "https://api.github.com/users/Aysh0309/orgs",
  "repos_url": "https://api.github.com/users/Aysh0309/repos",
  "events_url": "https://api.github.com/users/Aysh0309/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Aysh0309/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Aayush Awasthi",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": "i am a fresher in cse just started coding",
  "twitter_username": null,
  "public_repos": 11,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-09-14T12:31:46Z",
  "updated_at": "2026-05-11T07:44:36Z"
}
const app = express()
//virtual port 
const port = 4000
// / is a home route
// it uses a callback function
app.get('/', (req, res) => {
  res.send('Hello World!')
})
//instagram route 
app.get('/instagram',(req,res)=>{
    res.send("<h1>Aysh999</h1>")
})
//we have to restart  everytime we do a change
// hot reloading
app.get('/login',(req,res)=>{
    res.send('<h1>please login first</h1>')
})

app.get('/github',(req,res)=>{
    res.json(githubData);
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
