import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, saveProducts } from '../utils/productService'

const CATEGORIES = [
  { id: 'construction', name: 'Construction Equipments' },
  { id: 'material', name: 'Material Handling Equipment' },
  { id: 'grader', name: 'Motor Graders' },
  { id: 'attachments', name: 'Tractor Attachments' }
]

const IMAGE_PRESETS = [
  { name: 'S-3216 SUPER BHL Backhoe', path: '/Image/S-3216-SUPER-BHL-Backhoe.webp' },
  { name: 'S-3216 SUPER Loader', path: '/Image/S-3216-SUPER-loder.webp' },
  { name: 'S-3216 SUPER Loader with Grab', path: '/Image/S-3216-SUPER-L-Loader-with-Grab.webp' },
  { name: 'S-3216 SUPER Telescopic Loader (Grab)', path: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp' },
  { name: 'S-3216 SUPER Telescopic Loader (Std)', path: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Standard.webp' },
  { name: 'MG-5 Motor Grader', path: '/Image/MG-5-1320.webp' },
  { name: 's-2216-1 Attachment', path: '/Image/s-2216-1.webp' },
  { name: 'S-2212 Loader Attachment', path: '/Image/S-2212-–-Loaders-1.webp' },
  { name: 'S-2219 Loader Attachment', path: '/Image/S-2219-1.webp' },
  { name: 'S-2224 Magic Loader', path: '/Image/S-2224-1.webp' },
  { name: 'S-2225 Single Boom Grabber', path: '/Image/S-2225-3.webp' }
]

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('construction')
  const [products, setProducts] = useState(() => getProducts(activeTab))
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editIndex, setEditIndex] = useState(null) // null for Add Mode, number for Edit Mode

  // Form states
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [image, setImage] = useState(IMAGE_PRESETS[0].path)
  
  // Custom specs states (Metric)
  const [metricSpecs, setMetricSpecs] = useState([{ key: '', value: '' }])
  // Custom specs states (Imperial)
  const [imperialSpecs, setImperialSpecs] = useState([{ key: '', value: '' }])

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    setProducts(getProducts(tabId))
  }

  const openAddModal = () => {
    setName('')
    setDesc('')
    setImage(IMAGE_PRESETS[0].path)
    setMetricSpecs([{ key: 'power', value: '55 kW (74 HP)' }, { key: 'bucketCap', value: '0.26 m³' }])
    setImperialSpecs([{ key: 'power', value: '74 HP' }, { key: 'bucketCap', value: '0.34 cu.yd' }])
    setEditIndex(null)
    setIsModalOpen(true)
  }

  const openEditModal = (index) => {
    const prod = products[index]
    setName(prod.name)
    setDesc(prod.desc)
    setImage(prod.image)
    
    // Map metric specs object to array
    const mArray = Object.keys(prod.metric || {}).map(k => ({ key: k, value: prod.metric[k] }))
    setMetricSpecs(mArray.length ? mArray : [{ key: '', value: '' }])

    // Map imperial specs object to array
    const iArray = Object.keys(prod.imperial || {}).map(k => ({ key: k, value: prod.imperial[k] }))
    setImperialSpecs(iArray.length ? iArray : [{ key: '', value: '' }])

    setEditIndex(index)
    setIsModalOpen(true)
  }

  const handleAddMetricSpec = () => {
    setMetricSpecs([...metricSpecs, { key: '', value: '' }])
  }

  const handleRemoveMetricSpec = (idx) => {
    setMetricSpecs(metricSpecs.filter((_, i) => i !== idx))
  }

  const handleMetricSpecChange = (idx, field, val) => {
    const updated = [...metricSpecs]
    updated[idx][field] = val
    setMetricSpecs(updated)
  }

  const handleAddImperialSpec = () => {
    setImperialSpecs([...imperialSpecs, { key: '', value: '' }])
  }

  const handleRemoveImperialSpec = (idx) => {
    setImperialSpecs(imperialSpecs.filter((_, i) => i !== idx))
  }

  const handleImperialSpecChange = (idx, field, val) => {
    const updated = [...imperialSpecs]
    updated[idx][field] = val
    setImperialSpecs(updated)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!name.trim()) return

    // Convert specs array back to object
    const metricObj = {}
    metricSpecs.forEach(item => {
      if (item.key.trim()) metricObj[item.key.trim()] = item.value
    })

    const imperialObj = {}
    imperialSpecs.forEach(item => {
      if (item.key.trim()) imperialObj[item.key.trim()] = item.value
    })

    const productData = {
      name,
      desc,
      image,
      metric: metricObj,
      imperial: imperialObj
    }

    let newProducts = [...products]
    if (editIndex !== null) {
      newProducts[editIndex] = productData
    } else {
      newProducts.push(productData)
    }

    setProducts(newProducts)
    saveProducts(activeTab, newProducts)
    setIsModalOpen(false)
    
    // Refresh parent tab if they are currently on pages (or trigger storage events)
    window.dispatchEvent(new Event('storage'))
  }

  const handleDelete = (index) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const newProducts = products.filter((_, i) => i !== index)
      setProducts(newProducts)
      saveProducts(activeTab, newProducts)
      window.dispatchEvent(new Event('storage'))
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Top Banner */}
      <section className="bg-slate-900 text-white py-12 px-6 shadow-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#fc9700]">SHREE SADAR ADMIN PANEL</h1>
            <p className="text-slate-400 text-xs mt-1">Manage machine catalogs, technical specifications, and local assets directory.</p>
          </div>
          <Link to="/" className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2.5 px-6 rounded shadow transition-all">
            View Live Site
          </Link>
        </div>
      </section>

      {/* Main Content Workspace */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Categories Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-2 mb-3">Product Category</h2>
          {CATEGORIES.map(cat => {
            const isSelected = activeTab === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => handleTabChange(cat.id)}
                className={`w-full text-left px-4 py-3 rounded-lg font-bold text-xs transition-all flex justify-between items-center ${isSelected ? 'bg-slate-900 text-[#fc9700] shadow' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${isSelected ? 'bg-[#fc9700] text-slate-900' : 'bg-slate-100 text-slate-500'}`}>
                  {getProducts(cat.id).length}
                </span>
              </button>
            )
          })}
        </div>

        {/* Products Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="flex justify-between items-center bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
            <div>
              <h2 className="font-extrabold text-slate-900 text-base">
                {CATEGORIES.find(c => c.id === activeTab)?.name} List
              </h2>
              <p className="text-slate-500 text-[11px]">Currently showing live machine configurations.</p>
            </div>
            <button
              onClick={openAddModal}
              className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded shadow-sm flex items-center gap-1 transition-all"
            >
              + Add Product
            </button>
          </div>

          {products.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-lg p-16 text-center text-slate-500">
              <p className="text-xs">No products in this category yet. Click Add Product to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((prod, idx) => (
                <div key={idx} className="bg-white border border-slate-250 rounded-lg overflow-hidden shadow-sm flex flex-col justify-between hover:shadow transition-all group">
                  <div className="p-5">
                    <div className="h-40 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center overflow-hidden mb-4 relative">
                      <img src={prod.image} alt={prod.name} className="h-full w-full object-contain p-2" />
                      <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[9px] px-2 py-0.5 rounded font-mono">
                        {prod.image}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-[#fc9700] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-slate-500 text-xs mt-1.5 line-clamp-3 leading-relaxed">
                      {prod.desc}
                    </p>

                    {/* Quick Specs Matrix */}
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <span className="text-slate-400 block font-bold">Specs (Metric)</span>
                        <span className="font-semibold text-slate-700">
                          {Object.keys(prod.metric || {}).length} Fields
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-bold">Specs (Imperial)</span>
                        <span className="font-semibold text-slate-700">
                          {Object.keys(prod.imperial || {}).length} Fields
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-slate-100 bg-slate-50/50 flex gap-2">
                    <button
                      onClick={() => openEditModal(idx)}
                      className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs py-2 rounded transition-all"
                    >
                      Edit Config
                    </button>
                    <button
                      onClick={() => handleDelete(idx)}
                      className="bg-red-50 hover:bg-red-100 text-red-650 hover:text-red-700 font-bold text-xs py-2 px-4 rounded border border-red-200 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base text-[#fc9700]">
                  {editIndex !== null ? 'EDIT MACHINE CONFIGURATION' : 'ADD NEW MACHINE'}
                </h3>
                <p className="text-slate-400 text-[10px] mt-0.5">Define metadata and custom technical specification keys.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white text-2xl font-bold focus:outline-none"
              >
                &times;
              </button>
            </div>

            {/* Modal Form Scrollable Body */}
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
              
              {/* Row 1: Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Machine model name *</label>
                <input 
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#fc9700]"
                  placeholder="e.g. S-3216 SUPER PLUS BHL"
                />
              </div>

              {/* Row 2: Image Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Choose Local Asset Image</label>
                  <select
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#fc9700] bg-white"
                  >
                    {IMAGE_PRESETS.map((img, i) => (
                      <option key={i} value={img.path}>{img.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Custom Image Path</label>
                  <input 
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#fc9700]"
                    placeholder="/Image/custom-image.webp"
                  />
                </div>
              </div>

              {/* Row 3: Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Description</label>
                <textarea 
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows="3"
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#fc9700]"
                  placeholder="Write a clear overview of this machine..."
                />
              </div>

              {/* Dynamic Specs Builder: Metric */}
              <div className="border-t border-slate-200 pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Metric Specs Matrix</h4>
                  <button 
                    type="button" 
                    onClick={handleAddMetricSpec}
                    className="text-xs text-[#fc9700] font-bold hover:underline"
                  >
                    + Add Field
                  </button>
                </div>
                <div className="space-y-2">
                  {metricSpecs.map((item, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <input 
                        type="text"
                        placeholder="Spec Key (e.g. digDepth, power)"
                        value={item.key}
                        onChange={(e) => handleMetricSpecChange(index, 'key', e.target.value)}
                        className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs font-semibold focus:outline-none"
                      />
                      <input 
                        type="text"
                        placeholder="Spec Value (e.g. 4.77 m, 74 HP)"
                        value={item.value}
                        onChange={(e) => handleMetricSpecChange(index, 'value', e.target.value)}
                        className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <button 
                        type="button"
                        onClick={() => handleRemoveMetricSpec(index)}
                        className="text-red-500 hover:text-red-700 font-bold px-2 text-sm focus:outline-none"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Specs Builder: Imperial */}
              <div className="border-t border-slate-200 pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Imperial Specs Matrix</h4>
                  <button 
                    type="button" 
                    onClick={handleAddImperialSpec}
                    className="text-xs text-[#fc9700] font-bold hover:underline"
                  >
                    + Add Field
                  </button>
                </div>
                <div className="space-y-2">
                  {imperialSpecs.map((item, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <input 
                        type="text"
                        placeholder="Spec Key (e.g. power, dumpHeight)"
                        value={item.key}
                        onChange={(e) => handleImperialSpecChange(index, 'key', e.target.value)}
                        className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs font-semibold focus:outline-none"
                      />
                      <input 
                        type="text"
                        placeholder="Spec Value (e.g. 15.6 ft, 74 HP)"
                        value={item.value}
                        onChange={(e) => handleImperialSpecChange(index, 'value', e.target.value)}
                        className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <button 
                        type="button"
                        onClick={() => handleRemoveImperialSpec(index)}
                        className="text-red-500 hover:text-red-700 font-bold px-2 text-sm focus:outline-none"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </form>

            {/* Modal Footer */}
            <div className="bg-slate-100 p-4 border-t border-slate-200 flex justify-end gap-2">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="bg-slate-350 hover:bg-slate-400 text-slate-700 font-bold text-xs py-2 px-5 rounded focus:outline-none"
              >
                Cancel
              </button>
              <button 
                type="submit"
                onClick={handleSave}
                className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-6 rounded shadow-sm focus:outline-none"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}
