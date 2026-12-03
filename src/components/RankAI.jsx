import React, { useEffect, useState } from 'react'

const RankAI = () => {
  // logic
  const initialagentlist = [
    {
      id: 1,
      name: "codex",
      company: "openAI",
      rank: 1,
    }, 
    {
      id: 2,
      name: "Claude Code",
      company: "Antropic",
      rank: 2,
    }, 
    {
      id: 3,
      name: "Antigravity",
      company: "Google",
      rank: 3,
    }, 
    {
      id: 4,
      name: "Pickle",
      company: "Y combinator",
      rank: 4,
    }, 
  ]

  const [agentlist, setAgentlist] = useState([])

  /**
   * useffect: 컴포넌트가 렌더링 된 이후에 혹은 state의 변경을 감지하여 실행하게 도와주는 함수
   */

  // useEffect(() => {
  //   // dependency list와 state 변경이 일어날때마다 실행
  // }, [agentList])

  useEffect(() => {
    // 처음 렌더링 됐을 때 딱 한번 실행
    setAgentlist(initialagentlist)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // view
  return (
    <div>
      <h2>요즘 핫한 AI 에이전트 모음</h2>
      {agentlist.map((item) => (
        <div key={item.id} className='border border-red-400 p-1 m-1 inline-block bg-amber-50'>      
          <h4>{item.name} - {item.name}위</h4>
          <p>개발사: {item.company}</p>
        </div>
      ))}
    </div>
  )
}

export default RankAI