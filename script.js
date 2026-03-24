(function () {
	const styleMap = {
		// --- Spacing (Padding & Margin) ---
		"p-1": "padding: 0.25rem",
		"p-2": "padding: 0.5rem",
		"p-4": "padding: 1rem",
		"m-1": "margin: 0.25rem",
		"m-2": "margin: 0.5rem",
		"m-4": "margin: 1rem",
		"mt-4": "margin-top: 1rem",
		"mt-8": "margin-top: 2rem",

		// --- Colors (Background & Text) ---
		"bg-red": "background-color: #ef4444",
		"bg-blue": "background-color: #3b82f6",
		"bg-green": "background-color: #22c55e",
		"text-white": "color: white",
		"text-black": "color: black",
		"text-gray": "color: #4b5563",

		// --- Typography ---
		"text-center": "text-align: center",
		"text-left": "text-align: left",
		"text-xl": "font-size: 1.25rem",
		"text-2xl": "font-size: 1.5rem",

		// --- Borders & Shape ---
		border: "border: 1px solid #ccc",
		"border-gray": "border-color: #9ca3af",
		rounded: "border-radius: 0.25rem",
		"rounded-lg": "border-radius: 0.5rem",
	};

	function applyChaiStyles() {
		// Select ALL elements in the document that have a class attribute
		const allElements = document.querySelectorAll("[class]");

		allElements.forEach((element) => {
			// Get the list of classes as an array
			const classes = Array.from(element.classList);

			let appliedStyles = [];
			let classesToRemove = [];

			// Loop through each class on the element
			classes.forEach((className) => {
				// Check if the class starts with our prefix 'chai-'
				if (className.startsWith("chai-")) {
					// Extract the part after chai-
					const utilityKey = className.replace("chai-", "");

					// Look up the key in our styleMap
					if (styleMap[utilityKey]) {
						// If found, save the CSS string
						appliedStyles.push(styleMap[utilityKey]);
						// Mark this class to be removed later
						classesToRemove.push(className);
					} else {
						console.warn(
							`ChaiTailwind: Unknown utility class "${className}"`,
						);
					}
				}
			});

			// If we found any valid chai-
			if (appliedStyles.length > 0) {
				// A. Apply the styles inline
				// We join them with semicolons: "padding: 1rem; background-color: blue;"
				const currentStyle = element.getAttribute("style") || "";
				element.setAttribute(
					"style",
					currentStyle + "; " + appliedStyles.join("; "),
				);

				// B. Remove the processed classes from the DOM
				classesToRemove.forEach((cls) => element.classList.remove(cls));
			}
		});
	}

	applyChaiStyles();
})();
