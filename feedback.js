    function escapeHTML(text) {
      return String(text).replace(/[&<>"']/g, function(char) {
        return {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[char];
      });
    }

    function renderRemarks(list) {
      const container = document.getElementById("remarksContainer");
      document.getElementById("remarkCount").textContent = list.length;

      if (list.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); font-style: italic;">No remarks recorded yet. Be the first to publish feedback above.</p>';
        return;
      }

      container.innerHTML = list.map(function(item) {
        const count = Number(item.rating) || 5;
        const stars = "★".repeat(count) + "☆".repeat(5 - count);
        return '<div class="remark-entry">' +
          '<div class="remark-meta">' +
            '<strong>' + escapeHTML(item.name) + '</strong> • <span>' + escapeHTML(item.section) + '</span>' +
            '<small style="color: var(--text-secondary);">(' + escapeHTML(item.date) + ')</small>' +
            '<span class="remark-stars">' + stars + '</span>' +
          '</div>' +
          '<p>"' + escapeHTML(item.comment) + '"</p>' +
        '</div>';
      }).join("");
    }

    function loadRemarks() {
      const stored = localStorage.getItem("aliah_portfolio_remarks");
      const remarks = stored ? JSON.parse(stored) : [];
      renderRemarks(remarks);
    }

    document.getElementById("liveFeedbackForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("reviewerName").value.trim();
      const section = document.getElementById("reviewSection").value;
      const checkedStar = document.querySelector('input[name="rating"]:checked');
      const rating = checkedStar ? checkedStar.value : "5";
      const comment = document.getElementById("reviewNotes").value.trim();
      const today = new Date();
      const dateStr = today.toDateString();

      const stored = localStorage.getItem("aliah_portfolio_remarks");
      const remarks = stored ? JSON.parse(stored) : [];
      remarks.unshift({
        name: name,
        section: section,
        rating: rating,
        comment: comment,
        date: dateStr
      });

      localStorage.setItem("aliah_portfolio_remarks", JSON.stringify(remarks));
      renderRemarks(remarks);

      this.reset();
      document.getElementById("star5").checked = true;

      document.getElementById("confirmMessage").textContent =
        "Thank you, " + name + ". Your " + rating + "-star review has been published below.";
      document.getElementById("liveConfirmModal").style.display = "flex";
    });

    function closeConfirmModal() {
      document.getElementById("liveConfirmModal").style.display = "none";
    }

    loadRemarks();