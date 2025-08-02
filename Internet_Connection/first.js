
function checkConnection(){
    const connection=document.getElementById('connection');
    const ipAddress=document.getElementById('ipAddress');
    const network=document.getElementById('network');

    connection.textContent='Checking....';

    if(navigator.onLine){
        fetch('https://api.ipify.org?format=json')
        .then((res)=>res.json())
        .then((data)=>{
            ipAddress.textContent=data.ip;
            connection.textContent='Connected';

            const connect = navigator.connect;

            const networkStrength = connect ? connect.downlink+
            'Mbps':'unknown';

            network.textContent=networkStrength;
    }).catch(()=>{
            connection.textContent='DisConnected';
            ipAddress.textContent='-';
            network.textContent='-';
        })
    }else{
        connection.textContent='DisConnected';
        ipAddress.textContent='-';
        network.textContent='-';
    }
    
    

}

window.addEventListener("load",checkConnection);
