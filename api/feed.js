const { read, seed } = require('../archive')
module.exports = async (_, res) => {
  const { posts } = await read()
  res.setHeader('Cache-Control','public, s-maxage=60')
  res.setHeader('X-Robots-Tag','noindex')
  res.json([...posts,...seed])
}
