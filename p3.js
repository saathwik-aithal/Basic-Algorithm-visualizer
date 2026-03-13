const svg = document.getElementById("graph")

let nodes=[]
let edges=[]
let adj={}

let selectedNode=null

svg.addEventListener("click",e=>{

if(e.target.tagName==="circle") return

const rect=svg.getBoundingClientRect()

let x=e.clientX-rect.left
let y=e.clientY-rect.top

addNode(x,y)

})

function addNode(x,y){

let id=nodes.length

nodes.push({x,y})

drawGraph()

}

function addEdge(u,v){

edges.push([u,v,1])

drawGraph()

}

function drawGraph(){

svg.innerHTML=""

edges.forEach((e,i)=>{

let [u,v]=e

let line=document.createElementNS("http://www.w3.org/2000/svg","line")

line.setAttribute("x1",nodes[u].x)
line.setAttribute("y1",nodes[u].y)
line.setAttribute("x2",nodes[v].x)
line.setAttribute("y2",nodes[v].y)

line.setAttribute("class","edge")
line.setAttribute("id","edge"+i)

svg.appendChild(line)

})

nodes.forEach((n,i)=>{

let c=document.createElementNS("http://www.w3.org/2000/svg","circle")

c.setAttribute("cx",n.x)
c.setAttribute("cy",n.y)
c.setAttribute("r",20)
c.setAttribute("class","node")
c.setAttribute("id","node"+i)

c.addEventListener("click",e=>{

e.stopPropagation()

if(selectedNode==null){

selectedNode=i

}else{

addEdge(selectedNode,i)

selectedNode=null

}

})

svg.appendChild(c)

})

buildAdj()

}

function buildAdj(){

adj={}

edges.forEach(([u,v,w],i)=>{

if(!adj[u]) adj[u]=[]
if(!adj[v]) adj[v]=[]

adj[u].push([v,i])
adj[v].push([u,i])

})

}

function sleep(ms){
return new Promise(r=>setTimeout(r,ms))
}

function speed(){
return document.getElementById("speed").value
}

async function bfs(){

let q=[0]
let vis=new Set()

while(q.length){

let u=q.shift()

if(vis.has(u)) continue
vis.add(u)

document.getElementById("node"+u).classList.add("visited")

await sleep(speed())

for(let [v,e] of adj[u]){

document.getElementById("edge"+e).classList.add("visited")

q.push(v)

}

}

}

async function dfs(){

let vis=new Set()

async function go(u){

vis.add(u)

document.getElementById("node"+u).classList.add("visited")

await sleep(speed())

for(let [v,e] of adj[u]){

document.getElementById("edge"+e).classList.add("visited")

if(!vis.has(v))
await go(v)

}

}

await go(0)

}

async function dijkstra(){

let dist=Array(nodes.length).fill(Infinity)

dist[0]=0

let pq=[[0,0]]

while(pq.length){

pq.sort((a,b)=>a[0]-b[0])

let [d,u]=pq.shift()

document.getElementById("node"+u).classList.add("visited")

await sleep(speed())

for(let [v,e] of adj[u]){

let w=1

if(dist[v]>d+w){

dist[v]=d+w
pq.push([dist[v],v])

document.getElementById("edge"+e).classList.add("visited")

}

}

}

}

async function prim(){

let vis=new Set()
let pq=[[0,0]]

while(pq.length){

pq.sort((a,b)=>a[0]-b[0])

let [w,u]=pq.shift()

if(vis.has(u)) continue

vis.add(u)

document.getElementById("node"+u).classList.add("visited")

await sleep(speed())

for(let [v,e] of adj[u]){

if(!vis.has(v)){

pq.push([1,v])

document.getElementById("edge"+e).classList.add("visited")

}

}

}

}

async function kruskal(){

let parent=Array(nodes.length).fill(0).map((_,i)=>i)

function find(x){

if(parent[x]==x) return x
return parent[x]=find(parent[x])

}

function union(a,b){

parent[find(a)]=find(b)

}

let sorted=[...edges]

for(let i=0;i<sorted.length;i++){

let [u,v]=sorted[i]

if(find(u)!=find(v)){

union(u,v)

document.getElementById("node"+u).classList.add("visited")
document.getElementById("node"+v).classList.add("visited")
document.getElementById("edge"+i).classList.add("visited")

await sleep(speed())

}

}

}

async function start(){

drawGraph()

let algo=document.getElementById("algo").value

if(algo=="dfs") await dfs()
if(algo=="bfs") await bfs()
if(algo=="dijkstra") await dijkstra()
if(algo=="prim") await prim()
if(algo=="kruskal") await kruskal()

}

function toggleTheme(){

let body=document.body

if(body.classList.contains("light")){
body.classList.remove("light")
body.classList.add("dark")
}else{
body.classList.remove("dark")
body.classList.add("light")
}

}