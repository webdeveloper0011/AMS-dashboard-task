import React from 'react';

const PopUp = ({ isOpen, onClose, data }) => {
	if (!isOpen) return null;

	return (
		<>
			<div
				className="modal fade common-modal show"
			>
				<div className="modal-dialog">
					<div className="modal-content">
						<div className="modal-header">
							<button
								type="button"
								className="btn-close"
								onClick={onClose}
								aria-label="Close"
							>
							</button>
						</div>
						<div className="modal-body">
							<h5 className="modal-title">Saved Data</h5>
							{data ? (
								<table className='table popup-trip-table'>
									<tr>
										<td>Fatigue</td>
										<td>{data.fatigue}</td>
									</tr>
									<tr>
										<td>Sleep Obstruction</td>
										<td>{data.sleepObstruction}</td>
									</tr>
									<tr>
										<td>Sleep Rating</td>
										<td>{data.sleepRating}</td>
									</tr>
									<tr>
										<td>Pain</td>
										<td>{data.pain}</td>
									</tr>
									<tr>
										<td>Comments</td>
										<td>{data.comments}</td>
									</tr>
									<tr>
										<td>Selected Muscles</td>
										<td>{data.selectedMuscles?.length > 0 ? data.selectedMuscles.join(', ') : 'None'}</td>
									</tr>
								</table>

							) : (
								<p>No data available</p>
							)}
						</div>
						<div className="modal-footer">
							<button type="button" className="comn-btn" onClick={onClose}>
								Close
							</button>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default PopUp
