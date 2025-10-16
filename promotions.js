import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

export default function PromotionsAdmin(){
  const [list,setList]=useState([])
  const [form,setForm]=useState({title:'',desc:'',place:''})

  useEffect(()=>{fetchList()},[])
  const fetchList=async()=>{
    const { data } = await supabase.from('promotions').select('*').order('created_at',{ascending:false})
    setList(data||[])
  }

  const handleCreate=async()=>{
    await supabase.from('promotions').insert([{...form}])
    setForm({title:'',desc:'',place:''})
    fetchList()
  }

  const handleDelete=async(id)=>{
    await supabase.from('promotions').delete().eq('id',id)
    fetchList()
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-teal-700 mb-4">优惠管理（示例）</h2>
      <div className="grid gap-2">
        <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="标题" className="p-2 border" />
        <input value={form.place} onChange={e=>setForm({...form,place:e.target.value})} placeholder="地点" className="p-2 border" />
        <textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="描述" className="p-2 border" />
        <button onClick={handleCreate} className="bg-teal-600 text-white px-4 py-2 rounded">新增优惠</button>
      </div>
      <div className="mt-6 grid gap-3">
        {list.map(p=>(
          <div key={p.id} className="p-3 border rounded bg-white flex justify-between items-center">
            <div>
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm">{p.place}</div>
            </div>
            <button onClick={()=>handleDelete(p.id)} className="text-red-600">删除</button>
          </div>
        ))}
      </div>
    </div>
  )
}
