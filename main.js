async function getUsers () {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/')
        const data = await response.json()
        data.forEach(({name, username, phone, website}) => {
            document.querySelector('.users').innerHTML += 
            `
            <div class="users-card">
                <h2>${name}</h2>
                <p>${username}</p>
                <p>${phone}</p>
                <a href="${website}">Посетить сайт</a>
            </div>
            `
        });
    } catch (error) {
        console.error('gay', error)
    }   
}

getUsers()  

// async function startMedia () {
//     try {
//         const stream = await navigator.mediaDevices.getUserMedia({
//             video: true,
//             audio: false
//         })

//         const videoElem = document.querySelector('video')
//         videoElem.srcObject = stream
//     } catch (error) {
//         console.error(error)
//     }
// }

// startMedia()