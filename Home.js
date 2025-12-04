import bookdata from "../bookdata";
 function Home() {
return(
    <div>
<h2>books list </h2>
{bookdata.map((book)=> (
<div key ={book.id} style={{border:"1px solid black",panding:"10px",margin:"10px",borderRadius:"8px"}}>
    <h3>{book.title}</h3>
    <p>Author:{book.author}</p>
    <p>year:{book.year}</p>
</div>
   
))}
    </div>
);



}
export default Home;
 