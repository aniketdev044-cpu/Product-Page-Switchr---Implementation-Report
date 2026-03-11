 // Listen click on document
  document.addEventListener('click', function (event) {
    // Find closest switcher card from clicked element
    const card = event.target.closest('.custom-switcher-card');
    // If click was not inside a switcher card → stop
    if (!card) return;
    // Get product handle
    const handle = card.getAttribute('data-product-handle');
    // Update product data
    updateProductData(handle);
  });

  function updateProductData(handle) {
    // Show a loading state on the body/main content
    document.body.classList.add('is-loading');

    // Wait exactly 2 seconds before fetching and applying the new product data
    setTimeout(() => {
      // Fetch the full product page from the server
      fetch(`/products/${handle}`)
        .then((res) => res.text())
      .then((data) => {
        // Create a new DOM parser
        const parser = new DOMParser();
        // Parse the response text as HTML
        const doc = parser.parseFromString(data, 'text/html');
        // Get the new main content
        const newMainContent = doc.getElementById('MainContent');
        if (newMainContent) {
          // Replace the current main content with the new product data
          document.getElementById('MainContent').innerHTML = newMainContent.innerHTML;
          // Update the document title
          document.title = doc.title;
          // Update the URL without reloading
          window.history.pushState({}, '', `/products/${handle}`);
          // Smooth scroll to the top of the main content
          window.scrollTo({ top: 0, behavior: 'smooth' });
          // Remove loading state once fully updated
          document.body.classList.remove('is-loading');
        }
      })
      .catch((err) => {
        console.error('Failed to update product data:', err);
        document.body.classList.remove('is-loading');
      });
    }, 500); // 2000 milliseconds = 2 seconds
  }