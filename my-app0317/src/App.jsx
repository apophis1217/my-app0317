//실습 10가지 문제
//01)
// function App(){
//   return <h1>React 시작하기</h1>
// }
// export default App;

//02)
// function App(){
//   const name="지훈";
//   return <p>안녕하세요 {name}</p>
// }
// export default App;

//03)
// function App(){
//   return(
//     <div>
//       <h1>제목: 오늘의 메뉴</h1>
//       <p>내용: 김치볶음밥</p>
//     </div>
//   );
// }
// export default App;

//04)
// function App(){
//   return(
//     <div>
//       <h1>제목</h1>
//       <p>내용</p>
//     </div>
//   );
// }
// export default App;

//05)
// function App(){
//  return <img src="dog.jpg" width={100} alt="강아지" />
// }
// export default App;

//06)
// function App(){
//   return(
//   <div className="card">
//     <h2>프로필</h2>
//     <p>프론트엔드 개발자</p>
//   </div>
//   );
// }
// export default App;

//07)
// function App(){
//   const food="치킨";
//   const price="20000";
//   const element=<h2>{food}의 가격은 {price}입니다.</h2>

//   return element;
// }
// export default App;

//08)
// function App(){
//   const act=["게임", "영화", "운동"];

//   return(
//     <div>
//       <h2>내 취미</h2>
//       <ul>
//         {act.map((act,index)=>(
//         <li key={index}>{act}</li>
//         ))}
//      </ul>
//     </div>
//   )
// }
//export default App;

//09)
// function App(){
//   return <p style={{color:"blue", fontSize:"24px"}}>
//     style 적용 연습</p>
// }
// export default App;

//10)
// function App(){
//   const name="이진혁";
//   const age="23";
//   const act="여행";

//   return(
//   <div className="card">
//     <ul>
//       <h1 style={{color:"white"}}>{name}</h1>
//       <p style={{color:"blue", fontSize:"25px"}}>나이: {age}</p>
//       <p>취미: {act}</p>
//     </ul>
//   </div>
//   );
// }
// export default App;

// function App(){
//   const name="이진혁";
//   const age="23";
//   const act="볼링";
//   const clas="컴퓨터소프트웨어공학과";
//   const add="1234@naver.com";
//   const food="삼겹살";

//   return(
//     <div style={{border:"1px solid gray", padding:"20px", width:"250px"}} className="card">
//       <h1>Profile</h1>
//       <ul>
//         <li>이름: {name}</li>
//         <li>나이: {age}</li>
//         <li>주소: {add}</li>
//         <li>전공: {clas}</li>
//       </ul>

//       <h2>좋아하는 것</h2>
//       <ul>
//         <li>취미: {act}</li>
//         <li>음식: {food}</li>
//       </ul>
//     </div>
//   );
// }
// export default App;


