function hardReload() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(function(registrations) {
            for (let registration of registrations) {
                registration.unregister();
            }
            window.location.reload(true);
        });
    } else {
        window.location.reload(true);
    }
}

function checkVersion(version) {
    const newDiv = document.createElement('div');
    newDiv.className = 'version-style';
    newDiv.innerHTML="--BopsUtils--v" + version;
    document.body.appendChild(newDiv);

    if(!window.matchMedia('(display-mode: standalone)').matches)
        document.getElementById("ispwa").innerHTML = "Tap the three dots in the upper right corner to open the menu. Select Add to Home Screen";

    fetch('./data.json')
        .then(response => response.text())
        .then(data => {
            console.log(JSON.parse(data).version + " : " + version);
            if(JSON.parse(data).version != version){
                console.log('reloading');
                document.getElementById('ispwa').innerHTML = "<input type='button' id='btnRefresh' style='font-size:25px;'' value='Update'>"
                document.getElementById('btnRefresh').onclick = function() { hardReload(); }
            }
        })
        .catch(error => {
            console.log('Error:', error);
        });
}