import clgImg from '../assets/dkte-college-ichalkaranji.jpg'
function Home() {
  return(
    <>
      <h1>Home Page</h1>
    <div style={{justifyContent:'center', alignItems:'center', display:'flex'}}>
          <img src={clgImg} alt="" />
    </div>
  
    </>
  );
}
export default Home;