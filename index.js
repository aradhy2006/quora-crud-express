const express=require("express");
const app=express();
const port=3000;
const methodOverride = require("method-override");
// uuid
const { v4: uuidv4 } = require("uuid");


const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended :true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));
let posts=[
    {
        id:uuidv4(),
        user:"Aradhy dev tiwari",
        content : "learning is a never ending process",
    },{
         id:uuidv4(),
         user:"Aradhy dev tiwari",
        content : "learning is a never ending process",
    },
    {
         id:uuidv4(),
         user:"Aradhy dev tiwari",
        content : "learning is a never ending process",
    }
];
app.listen(port,()=>{
    console.log(`hi server is port${port}`);
});
app.get("/posts",(req,res)=>{
    res.render("index",{posts});
})
app.get("/posts/new",(req,res)=>{
    res.render("form.ejs");
})
app.post("/posts",(req,res)=>{
    let {user,content}=req.body;
    let id=uuidv4();
    posts.push({id,user,content});
    res.redirect("/posts");
});
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post = posts.find((p)=> id === p.id);
    res.render("show.ejs",{post});
});
app.patch("/posts/:id",(req,res)=>{
  let {id}=req.params;
  let newcontent=req.body.content;
  let post=posts.find((p)=> id===p.id);
  post.content=newcontent;
  res.send("patch updated");
})
// edit the content 
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs", {post});
    res.redirect("/posts");
});
// delete posts
app.delete("/posts/:id",(req,res)=>{
      let { id } = req.params;
      posts = posts.filter((p) => p.id !== id);
      res.redirect("/posts");
})