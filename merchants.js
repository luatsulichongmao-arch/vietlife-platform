import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function MerchantsAdmin(){
  const [list,setList]=useState([])
  const [form,setForm]=useState({name:'',address:'',phone:'',description:''})

  useEffect(()=>{fetchList()},[])
  const fetchList=async()=>{
    const { data } = await supabase.from('merchants').select('*').order('created_at',{ascending:false})
    setList(data||[])
  }

  const handleCreate=async()=>{
    await supabase.from('merchants').insert([{...form}])
    setForm({name:'',address:'',phone:'',description:''})
    fetchList()
  }

  const handleDelete=async(id)=>{
    await supabase.from('merchants').delete().eq('id',id)
    fetchList()
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-teal-700 mb-4">商家管理（示例）</h2>
      <div className="grid gap-2">
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="商家名称" className="p-2 border" />
        <input value={form.address} onChange={e=>setForm({...form,address:e.target.value})} placeholder="地址" className="p-2 border" />
        <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="电话" className="p-2 border" />
        <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="简介" className="p-2 border" />
        <button onClick={handleCreate} className="bg-teal-600 text-white px-4 py-2 rounded">新增商家</button>
      </div>
      <div className="mt-6 grid gap-3">
        {list.map(m=>(
          <div key={m.id} className="p-3 border rounded bg-white flex justify-between items-center">
            <div>
              <div className="font-semibold">{m.name}</div>
              <div className="text-sm">{m.address} • {m.phone}</div>
            </div>
            <button onClick={()=>handleDelete(m.id)} className="text-red-600">删除</button>
          </div>
        ))}
      </div>
    </div>
  )
}
