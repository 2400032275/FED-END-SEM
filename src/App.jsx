export default function Home() {
  const s = { name:"prasanna", roll:"2400032275", dept:"CSE",
     img:"pic.jpg" };

  return (
    <div>
      <img src={s.img} width="120" height="120" />
      <p>
        Name: {s.name}
        </p>
      <p>
        Roll: {s.roll}
        </p>
      <p>
        Dept: {s.dept}
        </p>
    </div>
  );
}