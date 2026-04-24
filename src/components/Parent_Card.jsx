import Card from './Card.jsx'

function Parent_Card(){
    const styles = {color: 'white', textAlign: 'center', paddingBlock: '2rem'}
    return (
        <>
            <h1 style = {styles}>BlockBuster Deals | Grab Now</h1>
            <div className="card-container">
                <Card title='Logitech MX Master 3S' img='https://imgs.search.brave.com/s_ecBoa7OHznQSMc4AkXZegSL_LYo8IZ2s9Bp2K2T-o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jb21w/dXRlY2hzdG9yZS5p/bi9fbmV4dC9pbWFn/ZT91cmw9aHR0cHM6/Ly9jZG4uY29tcHV0/ZWNoc3RvcmUuaW4v/dXBsb2Fkcy93cC8y/MDIyLzEwL01YLU1h/c3Rlci0zUy1HcmFw/aGl0ZS00LTEuanBn/Jnc9MjA0OCZxPTc1' info={['8,000 DPI','5 Programmable Buttons']} oldPrice='12,495' newPrice='8,999'/>
                <Card title='Apple Pencil (2nd Gen)' img='https://imgs.search.brave.com/Lss3FeGdw_81Gf1qKGux1ha4W671wGrRaD_SlkSNZAc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFDS3FtY25pSUwu/anBn' info={['Intuitive Touch Surface','Designed for iPad Pro']} oldPrice='11,900' newPrice='9,199'/>
                <Card title='Zebronics Zeb Transformer' img='https://imgs.search.brave.com/walGkPKswH3fQPZZKFWPns391ZtYo2uYbYKrNW1k2GI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bW9keGNvbXB1dGVy/cy5jb20vbW9keC8x/NzUzNzAzNjU2ODEy/LVplYnJvbmljcy1a/ZWItVHJhbnNmb3Jt/ZXItR2FtaW5nLUtl/eWJvYXJkLWFuZC1N/b3VzZS1Db21iby1X/aGl0ZS0yLmpwZw' info={['Intuitive Touch Surface','Designed for iPad Pro']} oldPrice='1,599' newPrice='899'/>
                <Card title='Portronics Toad 23 Wireless Mouse' img='https://imgs.search.brave.com/wZyjvPG6kcPO96tPeYfrjUMxhrZ3RKwk3G_6xiW6U5k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzQxNi80MTYvbDNr/aHNpODAvbW91c2Uv/eC9yL3MvdG9hZC0y/My1hZGp1c3RhYmxl/LWRwaS0yLTRnaHot/cG9ydHJvbmljcy1v/cmlnaW5hbC1pbWFn/ZW54d2d6c3F1YjM4/LmpwZWc_cT03MCZj/cm9wPWZhbHNl' info={['Wireless Mouse 2.4GHz','Optical Orientation']} oldPrice='599' newPrice='278'/>
            </div>
        </>
    )
}

export default Parent_Card;