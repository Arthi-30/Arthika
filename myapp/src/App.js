* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
 
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}
 
.App {
  min-height: 100vh;
}
 
.container {
  max-width: 1200px;
  margin: 0 auto;
}
 
h1 {
  text-align: center;
  color: white;
  margin-bottom: 30px;
  font-size: 2.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}
 
.form-section {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  margin-bottom: 30px;
}
 
.form-section h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
  border-bottom: 3px solid #667eea;
  padding-bottom: 10px;
}
 
.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}
 
.form-group {
  flex: 1;
  display: flex;
  flex-direction: column;
}
 
.form-group.full-width {
  width: 100%;
}
 
.form-group label {
  font-weight: 600;
  margin-bottom: 8px;
  color: #555;
  font-size: 0.95rem;
}
 
.form-group input {
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  font-size: 1rem;
  transition: all 0.3s ease;
}
 
.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
 
.button-group {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}
 
.btn {
  padding: 12px 30px;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
 
.btn-submit {
  background: #4CAF50;
  color: white;
  flex: 1;
}
 
.btn-submit:hover {
  background: #45a049;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(76, 175, 80, 0.3);
}
 
.btn-clear {
  background: #FF9800;
  color: white;
  flex: 1;
}
 
.btn-clear:hover {
  background: #f57c00;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 152, 0, 0.3);
}
 
.table-section {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
 
.table-section h2 {
  color: #333;
  margin-bottom: 20px;
  font-size: 1.5rem;
  border-bottom: 3px solid #667eea;
  padding-bottom: 10px;
}
 
.table-container {
  overflow-x: auto;
}
 
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}
 
thead {
  background: #667eea;
  color: white;
}
 
th {
  padding: 15px;
  text-align: left;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
}
 
td {
  padding: 15px;
  border-bottom: 1px solid #e0e0e0;
}
 
tbody tr {
  transition: background-color 0.2s ease;
}
 
tbody tr:hover {
  background-color: #f5f5f5;
}
 
.no-data {
  text-align: center;
  color: #999;
  font-style: italic;
  padding: 40px !important;
}
 
.btn-edit {
  background: #2196F3;
  color: white;
  padding: 8px 16px;
  margin-right: 8px;
  font-size: 0.9rem;
}
 
.btn-edit:hover {
  background: #1976D2;
  transform: scale(1.05);
}
 
.btn-delete {
  background: #f44336;
  color: white;
  padding: 8px 16px;
  font-size: 0.9rem;
}
 
.btn-delete:hover {
  background: #d32f2f;
  transform: scale(1.05);
}
 
/* Responsive Design */
@media (max-width: 768px) {
  .form-row {
    flex-direction: column;
  }
 
  .button-group {
    flex-direction: column;
  }
 
  h1 {
    font-size: 1.8rem;
  }
 
  .form-section,
  .table-section {
    padding: 20px;
  }
 
  table {
    font-size: 0.85rem;
  }
 
  th,
  td {
    padding: 10px;
  }
}
 