// Small source archives only. UTF-8 file names, deflate and no directory entries.
const {crc32,deflateRawSync}=require('node:zlib')
module.exports=function zip(files){
  const local=[],central=[]
  let offset=0
  for(const [path,data] of Object.entries(files)){
    const name=Buffer.from(path),body=Buffer.from(data),packed=deflateRawSync(body)
    const h=Buffer.alloc(30)
    h.writeUInt32LE(0x04034b50)
    h.writeUInt16LE(20,4)
    h.writeUInt16LE(0x800,6)
    h.writeUInt16LE(8,8)
    h.writeUInt16LE(33,12)
    h.writeUInt32LE(crc32(body),14)
    h.writeUInt32LE(packed.length,18)
    h.writeUInt32LE(body.length,22)
    h.writeUInt16LE(name.length,26)
    const c=Buffer.alloc(46)
    c.writeUInt32LE(0x02014b50)
    c.writeUInt16LE(20,4)
    h.copy(c,6,4)
    c.writeUInt32LE(offset,42)
    local.push(h,name,packed)
    central.push(c,name)
    offset+=h.length+name.length+packed.length
  }
  const end=Buffer.alloc(22),directory=Buffer.concat(central)
  end.writeUInt32LE(0x06054b50)
  end.writeUInt16LE(central.length/2,8)
  end.writeUInt16LE(central.length/2,10)
  end.writeUInt32LE(directory.length,12)
  end.writeUInt32LE(offset,16)
  return Buffer.concat([...local,directory,end])
}
