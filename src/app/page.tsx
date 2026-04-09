"use client"

import { Card } from "@/components/Card";
import GeoForms from "@/components/GeoFroms";
import { Person } from "@/components/Person";
import { peopleList } from "@/data/people";
import { Exercicio1 } from "./Exercicio1/Exercicio1";
import { CustomButton } from "@/components/CustomButton";
import { FormEvent, useState } from "react";
import { Person as p } from "@/types/Person";
import { TodoItem } from "@/types/TodoItem";


function Page() {
  const [count, setCount] = useState<number>(0); //Hook
  const [showSecret, setShowSecret] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>("");
  const [fullName, setFullName] = useState<p>({name: "andre", lastname: "costa"});

  const [list, setList] = useState<TodoItem[]>([{ label: `coisa1`, checked: false}, { label: 'coisa 2', checked: false }])

  const handleClickButton = () =>{
    setCount(count + 1)
    setCount(c => { return c + 5})
    setShowSecret(!showSecret);
  }

  //Exercicios
  // return (
  //   <Exercicio1 />
  // );

  const handleButton1 = () => alert("clicou no botao 1");
  const handleButton2 = () => alert("clicou no botao 2");
  const handleButton3 = () => alert("clicou no botao 3");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert("Enviado");
  }

  // Exemploes das aulas
  return (
    <div className="w-screen h-screen flex flex-col justify-center">
      <h1 className="font-bold text-2xl">Ola mundo</h1>
      <h2>Ola mundo 2</h2>

      <GeoForms />

      <Person
        name="Elon Musk"
        avatar="https://classic.exame.com/wp-content/uploads/2021/04/Elon-Musk.jpg?quality=7"
        roles={['CEO TESLA', 'CEO SpaceX']}
      />

      <Person
        name="Jeff Bezos"
        avatar="https://imageio.forbes.com/specials-images/imageserve/67531eb2b5f7c9e191f632d7/0x0.jpg?format=jpg&crop=711,713,x316,y125,safe&height=416&width=416&fit=bounds"
        roles={['CEO Amazon', 'CEO Blue Origin']}
      />

       <Person
        name="Joao"
        roles={['Barraca de acai']}
      />

      <hr />

      <Card author="">
        <>
          <h3 className="text-3xl font-bold italic">Frase de efeito</h3>
        </>
      </Card>

      <hr />

      {peopleList.length > 0 && 
        <ul>
          { peopleList.map(person => <li key={person.id}> {person.name} - {person.profession} </li>) }
        </ul>
      }

      <hr />

      <button onClick={() => alert("funcionou")} className="w-32 flex justify-center items-center p-3 bg-blue-300 text-white rounded-md">Click Aqui!</button>

      <hr />

      <CustomButton label="Clique aqui 1" aoClicar={handleButton1} />
      <CustomButton label="Clique aqui 2" aoClicar={handleButton2} />
      <CustomButton label="Clique aqui 3" aoClicar={handleButton3} />

      <hr />

      <form action="" className="mb-3" onSubmit={handleSubmit}>
        Nome: <input type="text" name="nome" id="nome" />
        <button type="submit" value="Enviar">Enviar</button>
      </form>

      <hr />
      <p>{count}</p>
      <button onClick={handleClickButton} className="p-3 w-32 flex justify-center items-center bg-blue-300 text-white rounded-md">+1</button>
      {showSecret && <div className="p-3 bg-blue-300 rounded-md mt-3 ">Area secreta</div>}
      <input onChange={(e) => {setNameInput(e.target.value)}}  type="text" name="name" id="name" className="border border-black p-3 text-xl text-black rounded" value={nameInput} />
      <p>{nameInput}</p>

      <hr />
      <input onChange={e => setFullName({...fullName, name: e.target.value })} type="text" name="nome2" id="nome2" className="border border-black p-3 text-2xl text-black rounded-md mb-3" placeholder="nome" />
      <input onChange={e => setFullName({...fullName, lastname: e.target.value })} type="text" name="sobrenome" id="sobrenome" className="border border-black p-3 text-2xl text-black rounded-md mb-3" placeholder="sobrenome" />
      <p>Meu nome é</p>
      <p>{fullName.name} {fullName.lastname}</p>

      <hr />

      <ul>
        {list.map(i => <li key={i.label}> {i.label} - {i.checked} </li>)}
      </ul>

    </div>
  );
}

export default Page;