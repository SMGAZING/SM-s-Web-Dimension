  document.addEventListener('keydown', function(event) {
            const key = event.key.toUpperCase();
            if (['E', 'Q', 'U', 'A', 'L'].includes(key)) {
                console.log("You clicked equal");
            } else {
                console.log("not equal");
            }
        });